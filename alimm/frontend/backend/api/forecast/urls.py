from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import forecast_all, ForecastViewSet

router = DefaultRouter()
router.register(r'forecast', ForecastViewSet, basename='forecast')

urlpatterns = [
    path('all/', forecast_all, name='forecast_all'),  # <-- Сначала!
    path('', include(router.urls)),                            # <-- Потом всё остальное
]