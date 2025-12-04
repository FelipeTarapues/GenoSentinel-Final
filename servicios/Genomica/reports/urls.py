"""
URLs para la aplicación Reports
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import PatientVariantReportViewSet

router = DefaultRouter()
router.register(r'reports', PatientVariantReportViewSet, basename='report')

urlpatterns = [
    path('', include(router.urls)),
]

