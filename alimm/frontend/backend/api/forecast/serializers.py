from rest_framework import serializers
from .models import Forecast, ForecastData, ForecastResult, ModelMetrics

class ForecastDataSerializer(serializers.ModelSerializer):
    class Meta:
        model = ForecastData
        fields = ['id', 'date', 'value', 'is_actual']

class ForecastResultSerializer(serializers.ModelSerializer):
    class Meta:
        model = ForecastResult
        fields = ['id', 'model', 'date', 'predicted_value', 'lower_bound', 'upper_bound', 'confidence']

class ModelMetricsSerializer(serializers.ModelSerializer):
    class Meta:
        model = ModelMetrics
        fields = ['model', 'mae', 'rmse', 'mape']

class ForecastSerializer(serializers.ModelSerializer):
    data = ForecastDataSerializer(many=True, read_only=True)
    results = ForecastResultSerializer(many=True, read_only=True)
    metrics = ModelMetricsSerializer(many=True, read_only=True)

    class Meta:
        model = Forecast
        fields = ['id', 'name', 'description', 'created_at', 'updated_at', 'data', 'results', 'metrics']

class ForecastCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Forecast
        fields = ['name', 'description']

class ForecastDataCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = ForecastData
        fields = ['date', 'value', 'is_actual']