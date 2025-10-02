from django.urls import path
from . import views

urlpatterns = [
    path('', views.contact_api_view, name='contact_api'),
] 