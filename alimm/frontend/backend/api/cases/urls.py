# backend/api/cases/urls.py
from rest_framework.routers import DefaultRouter
from .views import CaseStudyViewSet

# Router for case studies endpoint
router = DefaultRouter()
router.register(r'', CaseStudyViewSet, basename='casestudy')

urlpatterns = router.urls
