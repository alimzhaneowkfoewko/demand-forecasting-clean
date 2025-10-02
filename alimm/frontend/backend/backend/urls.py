from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from . import views

urlpatterns = [
    path('', views.index, name='index'),  # Главная страница
    path('admin/', admin.site.urls),
    path('api/contact/', include('contact.urls')),
    path('api/', include('api.urls')),  # Добавляем маршруты API
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT) 