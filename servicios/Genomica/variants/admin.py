"""
Admin configuration for Variants app
"""
from django.contrib import admin
from .models import GeneticVariant


@admin.register(GeneticVariant)
class GeneticVariantAdmin(admin.ModelAdmin):
    list_display = ['id', 'gene', 'chromosome', 'position', 'impact', 'created_at']
    list_filter = ['impact', 'chromosome', 'created_at']
    search_fields = ['gene__symbol', 'chromosome', 'position']
    readonly_fields = ['id', 'created_at']
    raw_id_fields = ['gene']
