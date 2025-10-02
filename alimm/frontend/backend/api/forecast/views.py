# backend/api/forecast/views.py

from rest_framework import viewsets, status
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from django.shortcuts import get_object_or_404
from .models import Forecast, ForecastData, ForecastResult, ModelMetrics
from .serializers import (
    ForecastSerializer,
    ForecastCreateSerializer,
    ForecastDataSerializer,
    ForecastDataCreateSerializer,
    ForecastResultSerializer,
    ModelMetricsSerializer
)
import pandas as pd
import numpy as np
import os
import json
import openai
from dotenv import load_dotenv
import re
from statsmodels.tsa.arima.model import ARIMA
from prophet import Prophet
from sklearn.ensemble import GradientBoostingRegressor
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense

# Load environment variables
load_dotenv(os.path.join(os.path.dirname(__file__), 'ALIMM/backend/.env'))

# Set OpenAI API key
openai.api_key = os.getenv('OPENAI_API_KEY')


def calculate_metrics(y_true, y_pred):
    """Calculate MAE, RMSE and MAPE metrics"""
    mae = np.mean(np.abs(y_true - y_pred))
    rmse = np.sqrt(np.mean((y_true - y_pred) ** 2))
    mape = np.mean(np.abs((y_true - y_pred) / y_true)) * 100
    return {
        'mae': float(mae),
        'rmse': float(rmse),
        'mape': float(mape)
    }


def prepare_data(df):
    """Prepare data for different models"""
    df['date'] = pd.to_datetime(df['date'])
    df.set_index('date', inplace=True)
    df.sort_index(inplace=True)
    return df


def train_arima(df, periods):
    """Train ARIMA model and make predictions"""
    model = ARIMA(df['value'], order=(1, 1, 1))
    fit = model.fit()
    forecast_obj = fit.get_forecast(steps=periods)
    preds = forecast_obj.predicted_mean.values
    ci = forecast_obj.conf_int()
    lower = ci.iloc[:, 0].values
    upper = ci.iloc[:, 1].values
    return preds, lower, upper


def train_prophet(df, periods):
    """Train Prophet model and make predictions"""
    df_prophet = df.reset_index().rename(columns={'date': 'ds', 'value': 'y'})
    model = Prophet(yearly_seasonality=True, weekly_seasonality=True)
    model.fit(df_prophet)
    future = model.make_future_dataframe(periods=periods, freq='M')
    forecast = model.predict(future)
    return forecast['yhat'][-periods:], forecast['yhat_lower'][-periods:], forecast['yhat_upper'][-periods:]


def train_lstm(df, periods):
    """Train LSTM model and make predictions"""
    data = df['value'].values.reshape(-1, 1)
    X, y = [], []
    for i in range(len(data) - 10):
        X.append(data[i:(i + 10)])
        y.append(data[i + 10])
    X, y = np.array(X), np.array(y)
    model = Sequential([
        LSTM(50, activation='relu', input_shape=(10, 1)),
        Dense(1)
    ])
    model.compile(optimizer='adam', loss='mse')
    model.fit(X, y, epochs=50, batch_size=32, verbose=0)
    last_sequence = data[-10:].reshape(1, 10, 1)
    predictions = []
    for _ in range(periods):
        pred = model.predict(last_sequence, verbose=0)
        predictions.append(pred[0, 0])
        last_sequence = np.roll(last_sequence, -1)
        last_sequence[0, -1, 0] = pred[0, 0]
    return np.array(predictions), None, None


def train_gbm(df, periods):
    """Train Gradient Boosting model and make predictions"""
    df['month'] = df.index.month
    df['month_sin'] = np.sin(2 * np.pi * df['month'] / 12)
    df['month_cos'] = np.cos(2 * np.pi * df['month'] / 12)
    df['lag1'] = df['value'].shift(1)
    df['lag2'] = df['value'].shift(2)
    df['rolling_mean'] = df['value'].rolling(3).mean()
    df = df.dropna()
    X = df[['month', 'month_sin', 'month_cos', 'lag1', 'lag2', 'rolling_mean']]
    y = df['value']
    model = GradientBoostingRegressor(n_estimators=100)
    model.fit(X, y)
    last_features = X.iloc[-1:].copy()
    predictions = []
    for _ in range(periods):
        pred = model.predict(last_features)[0]
        predictions.append(pred)
        last_features['lag1'] = pred
        last_features['lag2'] = last_features['lag1']
        last_features['rolling_mean'] = (pred + last_features['lag1'] + last_features['lag2']) / 3
    return np.array(predictions), None, None


class ForecastViewSet(viewsets.ModelViewSet):
    permission_classes = [AllowAny]
    queryset = Forecast.objects.all()
    serializer_class = ForecastSerializer

    def get_queryset(self):
        user = self.request.user
        if user.is_anonymous:
            return Forecast.objects.none()
        return self.queryset.filter(user=user)

    def get_serializer_class(self):
        if self.action == 'create':
            return ForecastCreateSerializer
        return ForecastSerializer

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    @action(detail=True, methods=['post'])
    def upload_data(self, request, pk=None):
        forecast = self.get_object()
        serializer = ForecastDataCreateSerializer(data=request.data, many=True)
        if serializer.is_valid():
            serializer.save(forecast=forecast)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['post'])
    def generate_forecast(self, request, pk=None):
        forecast = self.get_object()
        data = ForecastData.objects.filter(forecast=forecast, is_actual=True)
        if not data.exists():
            return Response({"error": "No historical data available"}, status=status.HTTP_400_BAD_REQUEST)

        df = pd.DataFrame(list(data.values('date', 'value')))
        df = prepare_data(df)

        model_type = request.data.get('model', 'arima')
        periods = int(request.data.get('periods', 12))

        if model_type == 'arima':
            predictions, lower_bound, upper_bound = train_arima(df, periods)
        elif model_type == 'prophet':
            predictions, lower_bound, upper_bound = train_prophet(df, periods)
        elif model_type == 'lstm':
            predictions, lower_bound, upper_bound = train_lstm(df, periods)
        elif model_type == 'gbm':
            predictions, lower_bound, upper_bound = train_gbm(df, periods)
        else:
            return Response({"error": "Invalid model type"}, status=status.HTTP_400_BAD_REQUEST)

        # Расчёт метрик на последних periods точках (если исторических достаточно)
        metrics = {}
        if len(df['value'].values) >= periods:
            metrics = calculate_metrics(df['value'].values[-periods:], predictions[:periods])
        else:
            metrics = calculate_metrics(df['value'].values, predictions[:len(df['value'].values)])

        last_date = df.index[-1]
        for i in range(periods):
            next_date = last_date + pd.DateOffset(months=i + 1)
            ForecastResult.objects.create(
                forecast=forecast,
                model=model_type,
                date=next_date,
                predicted_value=float(predictions[i]),
                lower_bound=float(lower_bound[i]) if lower_bound is not None else None,
                upper_bound=float(upper_bound[i]) if upper_bound is not None else None,
                confidence=0.95
            )

        ModelMetrics.objects.create(forecast=forecast, model=model_type, **metrics)

        return Response({
            "message": "Forecast generated successfully",
            "forecast": predictions.tolist(),
            "metrics": metrics
        }, status=status.HTTP_200_OK)

    def create(self, request, *args, **kwargs):
        print("=== REQUEST DATA ===")
        print(request.data)
        serializer = self.get_serializer(data=request.data)
        if not serializer.is_valid():
            print("=== VALIDATION ERRORS ===")
            print(serializer.errors)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)

    @action(detail=False, methods=['post'], url_path='gpt', permission_classes=[AllowAny])
    def gpt(self, request):
        """
        Метод для GPT-прогноза. Обрабатывает два возможных формата ответа:
        1) JSON-объект: {"priceForecast": [...], "salesForecast": [...]}
        2) Два отдельных JSON-массива подряд: [...prices...], [...sales...]
        """
        data = request.data
        series = data.get("data", [])
        date_col = data.get("dateColumn", "")
        val_col = data.get("valueColumn", "")
        periods = int(data.get("periods", 12))

        # 1) Формируем историю цен
        history_price = ", ".join(f"{row[date_col]}:{row[val_col]}" for row in series)

        # 2) Формируем историю продаж и запомним последний фактический sales
        sales_series = [int(row.get("sales", 0)) for row in series]
        last_actual_sales = sales_series[-1] if sales_series else None
        dates = [row[date_col] for row in series]
        history_sales = ", ".join(f"{d}:{s}" for d, s in zip(dates, sales_series))

        # 3) Строим system-prompt и user-prompt
        system_prompt = (
            "Ты — эксперт по бизнес-прогнозированию продаж. "
            "Анализируй исторические данные по цене и продажам, учитывай сезонность, долгосрочные тренды, "
            "влияние погоды (по данным с погодного API), а также маркетинговые акции и промо-кампании. "
            "В ответе верни JSON-объект вида: "
            "\"priceForecast\" — массив из {periods} прогнозных цен, "
            "\"salesForecast\" — массив из {periods} прогнозных чисел-продаж. "
            "Никаких лишних слов, только JSON-объект."
        ).replace("{periods}", str(periods))

        user_prompt = (
            f"Исторические данные по цене: {history_price}.\n"
            f"Исторические данные по продажам: {history_sales}.\n"
            f"Погода: {data.get('weather_info', '')}.\n"
            f"Маркетинговые акции: {data.get('campaigns_info', '')}.\n"
            f"Сгенерируй прогноз на {periods} месяцев вперёд "
            f"в виде JSON-объекта {{\"priceForecast\": [...], \"salesForecast\": [...]}}."
        )

        # 4) Запрос к OpenAI
        try:
            resp = openai.ChatCompletion.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt},
                ],
                temperature=0.0,
                max_tokens=700,
            )
        except Exception as e:
            return Response(
                {"error": f"Ошибка при обращении к OpenAI: {e}"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

        content = resp.choices[0].message.content.strip()

        price_fc = []
        sales_fc = []

        # 5) Попытка сразу распарсить content как JSON-объект
        try:
            parsed_obj = json.loads(content)
            if (
                isinstance(parsed_obj, dict)
                and "priceForecast" in parsed_obj
                and "salesForecast" in parsed_obj
                and isinstance(parsed_obj["priceForecast"], list)
                and isinstance(parsed_obj["salesForecast"], list)
            ):
                price_fc = parsed_obj["priceForecast"]
                sales_fc = parsed_obj["salesForecast"]
        except Exception:
            pass

        # 6) Если объектного формата не найдено, пробуем найти два массива подряд
        if not price_fc or not sales_fc:
            arrays = re.findall(r"\[\s*[\d\-\.,\s]+\s*\]", content)
            if len(arrays) >= 2:
                try:
                    price_fc = json.loads(arrays[0])
                    sales_fc = json.loads(arrays[1])
                except Exception as e:
                    return Response(
                        {"error": f"Ошибка разбора JSON-массивов: {e}", "raw": content},
                        status=status.HTTP_500_INTERNAL_SERVER_ERROR
                    )
            else:
                match = re.search(
                    r"\{[\s\S]*\"priceForecast\"\s*:\s*\[[\s\S]*?\][\s\S]*?\"salesForecast\"\s*:\s*\[[\s\S]*?\][\s\S]*?\}",
                    content
                )
                if match:
                    try:
                        parsed_obj = json.loads(match.group(0))
                        price_fc = parsed_obj.get("priceForecast", [])
                        sales_fc = parsed_obj.get("salesForecast", [])
                    except Exception as e:
                        return Response(
                            {"error": f"Ошибка разбора вложенного JSON: {e}", "raw": content},
                            status=status.HTTP_500_INTERNAL_SERVER_ERROR
                        )
                else:
                    print("=== NO VALID FORECAST FORMAT FOUND ===")
                    print("RAW CONTENT:", content)
                    return Response(
                        {"error": "Ответ GPT не содержит ни JSON-объекта, ни двух JSON-массивов", "raw": content},
                        status=status.HTTP_500_INTERNAL_SERVER_ERROR
                    )

        # 7) Проверяем, что полученные значения — списки нужной длины
        if not isinstance(price_fc, list) or not isinstance(sales_fc, list):
            return Response(
                {"error": "GPT вернул не списки в нужном формате", "raw": content},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

        # 8) Масштабирование продаж, чтобы максимум не превышал 426
        if sales_fc:
            try:
                max_sales = max(sales_fc)
            except Exception:
                max_sales = None

            if max_sales and max_sales > 426:
                factor = 426 / max_sales
                sales_fc = [round(s * factor) for s in sales_fc]

        # 9) Сдвигаем прогноз так, чтобы первая точка sales совпадала с последним фактическим значением
        if last_actual_sales is not None and sales_fc:
            # Рассчитываем разницу между последним фактическим и первым прогнозом
            shift = last_actual_sales - sales_fc[0]
            shifted = []
            for s in sales_fc:
                new_val = round(s + shift)
                # Обрезаем в диапазоне [0, 426]
                new_val = max(0, min(426, new_val))
                shifted.append(new_val)
            sales_fc = shifted

        return Response({
            "forecast": price_fc,
            "forecastSales": sales_fc,
        }, status=status.HTTP_200_OK)

    @action(detail=True, methods=['get'], url_path='metrics')
    def metrics(self, request, pk=None):
        forecast = self.get_object()
        qs = ModelMetrics.objects.filter(forecast=forecast)
        serializer = ModelMetricsSerializer(qs, many=True)
        return Response(serializer.data)


@api_view(['POST', 'OPTIONS'])
@permission_classes([AllowAny])
def forecast(request):
    """
    Этот эндпоинт отличается лишь тем, что отдельно обрабатывает GPT-запрос без
    ModelViewSet (по факту очень похоже на action 'gpt' выше).
    """
    print("=== FORECAST VIEW CALLED ===")
    print(f"Method: {request.method}")
    print(f"Headers: {request.headers}")
    print(f"Data: {request.data}")

    if request.method == 'OPTIONS':
        return Response({}, status=status.HTTP_200_OK)

    try:
        if not openai.api_key:
            return Response(
                {"error": "OpenAI API key не настроен. Обратитесь к администратору."},
                status=status.HTTP_503_SERVICE_UNAVAILABLE
            )

        payload = request.data
        series = payload["data"]
        date_col = payload["dateColumn"]
        val_col = payload["valueColumn"]
        periods = int(payload.get("periods", 12))

        # История цен
        history_price = ", ".join(f"{row[date_col]}:{row[val_col]}" for row in series)
        # История продаж
        sales_series = [int(row.get("sales", 0)) for row in series]
        last_actual_sales = sales_series[-1] if sales_series else None
        dates = [row[date_col] for row in series]
        history_sales = ", ".join(f"{d}:{s}" for d, s in zip(dates, sales_series))

        system_prompt = (
            "Ты — эксперт по бизнес-прогнозированию продаж. "
            "Анализируй исторические данные по цене и продажам, учитывай сезонность, долгосрочные тренды, "
            "влияние погоды (по данным с погодного API), а также маркетинговые акции и промо-кампании. "
            "В ответе верни JSON-объект вида: "
            "{ \"priceForecast\": [ ...числа... ], "
            "\"salesForecast\": [ ...числа... ] }, без пояснений."
        )

        user_prompt = (
            f"Исторические данные по цене: {history_price}.\n"
            f"Исторические данные по продажам: {history_sales}.\n"
            f"Погода: {payload.get('weather_info', '')}.\n"
            f"Маркетинговые акции: {payload.get('campaigns_info', '')}.\n"
            f"Сгенерируй прогноз на {periods} месяцев вперед в виде JSON-объекта "
            f"{{\"priceForecast\": [...], \"salesForecast\": [...]}}."
        )

        print("=== SYSTEM PROMPT ===")
        print(system_prompt)
        print("=== USER PROMPT ===")
        print(user_prompt)

        resp = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
            temperature=0.0,
            max_tokens=700,
        )

        content = resp.choices[0].message.content.strip()

        # Сразу пытаемся распарсить весь ответ как JSON-объект:
        try:
            parsed = json.loads(content)
            price_fc = parsed.get("priceForecast", [])
            sales_fc = parsed.get("salesForecast", [])
        except Exception:
            # Если не получилось, пробуем regex- поиск
            match = re.search(
                r"\{[\s\S]*\"priceForecast\"\s*:\s*\[[\s\S]*?\][\s\S]*?\"salesForecast\"\s*:\s*\[[\s\S]*?\][\s\S]*?\}",
                content
            )
            if not match:
                print("=== NO JSON OBJECT FOUND ===")
                print("RAW CONTENT:", content)
                return Response(
                    {"error": "Не найден JSON-объект с полями priceForecast и salesForecast", "raw": content},
                    status=status.HTTP_500_INTERNAL_SERVER_ERROR
                )
            json_text = match.group(0)
            try:
                parsed = json.loads(json_text)
                price_fc = parsed.get("priceForecast", [])
                sales_fc = parsed.get("salesForecast", [])
            except json.JSONDecodeError as e:
                return Response(
                    {"error": "Ошибка разбора JSON", "detail": str(e), "json_text": json_text},
                    status=status.HTTP_500_INTERNAL_SERVER_ERROR
                )

        # Масштабирование продаж, чтобы максимум не превышал 426
        if isinstance(sales_fc, list) and sales_fc:
            try:
                max_sales = max(sales_fc)
            except Exception:
                max_sales = None

            if max_sales and max_sales > 426:
                factor = 426 / max_sales
                sales_fc = [round(s * factor) for s in sales_fc]

        # Сдвигаем прогноз так, чтобы первая точка sales совпадала с последним фактическим
        if last_actual_sales is not None and isinstance(sales_fc, list) and sales_fc:
            shift = last_actual_sales - sales_fc[0]
            shifted = []
            for s in sales_fc:
                new_val = round(s + shift)
                new_val = max(0, min(426, new_val))
                shifted.append(new_val)
            sales_fc = shifted

        print("=== PRICE FORECAST ===", price_fc)
        print("=== SALES FORECAST ===", sales_fc)

        return Response({
            "forecast": price_fc,
            "forecastSales": sales_fc,
        }, status=status.HTTP_200_OK)

    except Exception as e:
        import traceback
        print("=== FORECAST ERROR ===")
        traceback.print_exc()
        return Response(
            {"error": str(e), "trace": traceback.format_exc()},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@api_view(['POST'])
@permission_classes([AllowAny])
def forecast_models(request):
    """
    Возвращает прогнозы по 5 классическим моделям.
    Для каждой модели дополнительно возвращаем "<model>Sales" —
    простой ARIMA-прогноз для продаж (колонки "sales" из входных данных).
    """
    data = request.data
    series = data.get("data", [])
    date_col = data.get("dateColumn")
    val_col = data.get("valueColumn")
    periods = int(data.get("periods", 12))

    # 1) Сформируем DataFrame для цен
    df_price = pd.DataFrame(series)[[date_col, val_col]].rename(
        columns={date_col: "date", val_col: "value"}
    )
    df_price["value"] = pd.to_numeric(df_price["value"], errors="coerce")
    df_price["date"] = pd.to_datetime(df_price["date"], dayfirst=True)
    df_price = df_price.dropna(subset=["date", "value"])
    df_price.set_index("date", inplace=True)
    df_price.sort_index(inplace=True)

    # 2) Сформируем DataFrame для продаж, если есть столбец "sales"
    df_sales = None
    df_temp = pd.DataFrame(series)
    if "sales" in df_temp.columns:
        df_sales = df_temp[[date_col, "sales"]].rename(
            columns={date_col: "date", "sales": "value"}
        )
        df_sales["value"] = pd.to_numeric(df_sales["value"], errors="coerce")
        df_sales["date"] = pd.to_datetime(df_sales["date"], dayfirst=True)
        df_sales = df_sales.dropna(subset=["date", "value"])
        df_sales.set_index("date", inplace=True)
        df_sales.sort_index(inplace=True)

    # 3) Сделаем ARIMA-прогноз "продаж" (на один раз) для <model>Sales
    sales_arima_preds = []
    if df_sales is not None and len(df_sales) >= 10:
        try:
            sales_model = ARIMA(df_sales["value"], order=(1, 1, 1)).fit()
            sales_fc = sales_model.get_forecast(steps=periods).predicted_mean.values
            sales_arima_preds = sales_fc.tolist()
        except Exception as e:
            print("Sales ARIMA error:", e)

    # 4) Теперь прогнозируем цену для каждой классической модели:

    # --- ARIMA для цены ---
    arima_price = []
    arima_lower = []
    arima_upper = []
    try:
        model_arima = ARIMA(df_price["value"], order=(1, 1, 1)).fit()
        fc_obj = model_arima.get_forecast(steps=periods)
        preds = fc_obj.predicted_mean.values
        ci = fc_obj.conf_int()
        arima_price = preds.tolist()
        arima_lower = ci.iloc[:, 0].values.tolist()
        arima_upper = ci.iloc[:, 1].values.tolist()
    except Exception as e:
        print("Price ARIMA error:", e)

    # --- Prophet для цены ---
    prophet_price = []
    try:
        p, pl, pu = train_prophet(df_price, periods)
        prophet_price = p.tolist()
    except Exception as e:
        print("Prophet error:", e)

    # --- GBM для цены ---
    gbm_price = []
    try:
        gbm_preds, _, _ = train_gbm(df_price, periods)
        gbm_price = gbm_preds.tolist()
    except Exception as e:
        print("GBM error:", e)

    # --- LSTM для цены ---
    lstm_price = []
    try:
        lstm_preds, _, _ = train_lstm(df_price, periods)
        lstm_price = lstm_preds.tolist()
    except Exception as e:
        print("LSTM error:", e)

    # --- XGBoost для цены ---
    xgb_price = []
    try:
        import xgboost as xgb
        df_xgb = df_price.copy()
        df_xgb["lag1"] = df_xgb["value"].shift(1)
        df_xgb["lag2"] = df_xgb["value"].shift(2)
        df_xgb["lag3"] = df_xgb["value"].shift(3)
        df_xgb["rolling_mean"] = df_xgb["value"].rolling(window=3).mean()
        df_xgb = df_xgb.dropna()
        X = df_xgb[["lag1", "lag2", "lag3", "rolling_mean"]]
        y = df_xgb["value"]
        model_xgb = xgb.XGBRegressor(n_estimators=50, max_depth=3)
        model_xgb.fit(X, y)
        last_features = X.iloc[-1:].copy()
        for _ in range(periods):
            pred = model_xgb.predict(last_features)[0]
            xgb_price.append(pred)
            last_features["lag1"] = pred
            last_features["lag2"] = last_features["lag1"]
            last_features["lag3"] = last_features["lag2"]
            last_features["rolling_mean"] = (pred + last_features["lag1"] + last_features["lag2"]) / 3
    except Exception as e:
        print("XGBoost error:", e)

    # 5) Если ARIMA-прогноз продаж не удался, заполним None
    if not sales_arima_preds:
        sales_arima_preds = [None] * periods

    # 6) Для каждой модели возвращаем "<model>Sales" = sales_arima_preds
    return Response({
        "arima":       arima_price,
        "arimaSales":  sales_arima_preds,
        "arimaLower":  arima_lower,
        "arimaUpper":  arima_upper,

        "prophet":     prophet_price,
        "prophetSales": sales_arima_preds,

        "gbm":         gbm_price,
        "gbmSales":    sales_arima_preds,

        "lstm":        lstm_price,
        "lstmSales":   sales_arima_preds,

        "xgboost":     xgb_price,
        "xgboostSales": sales_arima_preds,
    })
