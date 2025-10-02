from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Dict, Any
import pandas as pd
import numpy as np
from datetime import datetime, timedelta
from prophet import Prophet
import openai
import os

router = APIRouter()

class ForecastRequest(BaseModel):
    data: List[Dict[str, Any]]
    dateColumn: str
    valueColumn: str
    periods: int

@router.post("/api/forecast")
async def generate_forecast(request: ForecastRequest):
    try:
        # Преобразование данных в DataFrame
        df = pd.DataFrame(request.data)
        
        # Подготовка данных для Prophet
        df_prophet = df[[request.dateColumn, request.valueColumn]].copy()
        df_prophet.columns = ['ds', 'y']
        df_prophet['ds'] = pd.to_datetime(df_prophet['ds'])
        
        # Создание и обучение модели
        model = Prophet(
            yearly_seasonality=True,
            weekly_seasonality=True,
            daily_seasonality=False,
            seasonality_mode='multiplicative'
        )
        model.fit(df_prophet)
        
        # Генерация прогноза
        future = model.make_future_dataframe(periods=request.periods, freq='M')
        forecast = model.predict(future)
        
        # Подготовка данных для графика
        historical_data = df_prophet.to_dict('records')
        forecast_data = forecast[['ds', 'yhat']].tail(request.periods).to_dict('records')
        
        # Форматирование данных
        chart_data = []
        for item in historical_data:
            chart_data.append({
                request.dateColumn: item['ds'].strftime('%Y-%m-%d'),
                request.valueColumn: float(item['y']),
                'forecast': None
            })
        
        for item in forecast_data:
            chart_data.append({
                request.dateColumn: item['ds'].strftime('%Y-%m-%d'),
                request.valueColumn: None,
                'forecast': float(item['yhat'])
            })
            
        # Анализ тренда и сезонности
        trend_direction = "растущий" if forecast['trend'].iloc[-1] > forecast['trend'].iloc[0] else "падающий"
        avg_growth = ((forecast['yhat'].iloc[-1] / df_prophet['y'].iloc[-1]) - 1) * 100
        
        # Генерация отчета с помощью OpenAI
        openai.api_key = os.getenv("OPENAI_API_KEY")
        analysis_prompt = f"""
        Проанализируй следующие данные о продажах и составь краткий отчет:
        - Тренд: {trend_direction}
        - Средний рост: {avg_growth:.1f}%
        - Период прогноза: {request.periods} месяцев
        - Сезонность: {model.seasonalities}
        
        Опиши основные тенденции, сезонные паттерны и дай рекомендации по оптимизации продаж.
        """
        
        completion = openai.ChatCompletion.create(
            model="gpt-4",
            messages=[
                {"role": "system", "content": "Ты - эксперт по анализу данных и прогнозированию продаж."},
                {"role": "user", "content": analysis_prompt}
            ]
        )
        
        ai_report = completion.choices[0].message.content
        
        # Структурирование отчета
        report = {
            "trend": f"Тренд {trend_direction}, средний рост {avg_growth:.1f}%",
            "seasonality": "Выявлена сезонность в данных" if model.seasonalities else "Сезонность не выявлена",
            "growth": f"Прогноз на {request.periods} месяцев: {avg_growth:+.1f}%",
            "details": ai_report,
            "recommendations": [
                "Учитывайте сезонные колебания при планировании",
                "Оптимизируйте запасы в соответствии с прогнозом",
                "Планируйте маркетинговые активности с учетом тренда"
            ]
        }
        
        return {
            "data": chart_data,
            "dateColumn": request.dateColumn,
            "valueColumn": request.valueColumn,
            "report": report
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e)) 