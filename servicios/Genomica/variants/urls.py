"""
URLs para la aplicación Variants
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import GeneticVariantViewSet

router = DefaultRouter()
router.register(r'variants', GeneticVariantViewSet, basename='variant')

urlpatterns = [
    path('', include(router.urls)),
]

