from django.urls import path, include
from rest_framework.routers import DefaultRouter
from api.forecast.views import ForecastViewSet, forecast, forecast_models
from api.cases.views import CaseStudyViewSet
from api.blog.views import BlogPostViewSet
from api.users.views import UserRegistrationView, UserProfileView, UserDetailView, me
from api.users.social_auth import google_auth

router = DefaultRouter()
router.register(r'forecast', ForecastViewSet, basename='forecast')
router.register(r'cases', CaseStudyViewSet)
router.register(r'blog', BlogPostViewSet)

urlpatterns = [
    path('forecast/gpt/', forecast, name='forecast-gpt'),
    path('forecast/models/', forecast_models, name='forecast-models'),
    path('forecast/', include(router.urls)),
    # User related endpoints
    path('users/register/', UserRegistrationView.as_view(), name='user-register'),
    path('users/profile/', UserProfileView.as_view(), name='user-profile'),
    path('users/me/', UserDetailView.as_view(), name='user-detail'),
    path('users/me/', me, name='user-me'),
    # Social auth endpoints
    path('auth/social/google/', google_auth, name='google-auth'),
    path('auth/', include('dj_rest_auth.urls')),
    path('auth/registration/', include('dj_rest_auth.registration.urls')),
    path('auth/social/', include('allauth.socialaccount.urls')),
]