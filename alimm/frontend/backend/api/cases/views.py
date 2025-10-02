# backend/api/cases/views.py
from rest_framework import viewsets, filters
from rest_framework.permissions import AllowAny
from .models import CaseStudy
from .serializers import CaseStudySerializer

class CaseStudyViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Read-only ViewSet for Case Studies with search and ordering functionality.
    """
    permission_classes = [AllowAny]
    queryset = CaseStudy.objects.all()
    serializer_class = CaseStudySerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'company', 'industry', 'problem', 'solution', 'results']
    ordering_fields = ['created_at', 'updated_at']
    ordering = ['-created_at']
