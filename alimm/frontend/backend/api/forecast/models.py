from django.db import models
from django.contrib.auth.models import User

class Forecast(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def _str_(self):
        return self.name

class ForecastData(models.Model):
    forecast = models.ForeignKey(Forecast, on_delete=models.CASCADE, related_name='data')
    date = models.DateField()
    value = models.FloatField()
    is_actual = models.BooleanField(default=True)

    class Meta:
        ordering = ['date']

    def _str_(self):
        return f"{self.forecast.name} - {self.date}: {self.value}"

class ForecastResult(models.Model):
    MODEL_CHOICES = [
        ('arima', 'ARIMA'),
        ('prophet', 'Prophet'),
        ('lstm', 'LSTM'),
        ('gbm', 'Gradient Boosting'),
    ]

    forecast = models.ForeignKey(Forecast, on_delete=models.CASCADE, related_name='results')
    model = models.CharField(max_length=20, choices=MODEL_CHOICES)
    date = models.DateField()
    predicted_value = models.FloatField()
    lower_bound = models.FloatField()
    upper_bound = models.FloatField()
    confidence = models.FloatField()

    class Meta:
        ordering = ['date', 'model']

    def _str_(self):
        return f"{self.forecast.name} - {self.model} - {self.date}: {self.predicted_value}"

class ModelMetrics(models.Model):
    forecast = models.ForeignKey(Forecast, on_delete=models.CASCADE, related_name='metrics')
    model = models.CharField(max_length=20, choices=ForecastResult.MODEL_CHOICES)
    mae = models.FloatField()  # Mean Absolute Error
    rmse = models.FloatField()  # Root Mean Square Error
    mape = models.FloatField()  # Mean Absolute Percentage Error
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def _str_(self):
        return f"{self.forecast.name} - {self.model} - MAE: {self.mae:.2f}"