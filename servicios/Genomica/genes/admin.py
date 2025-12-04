"""
Admin configuration for Genes app
"""
from django.contrib import admin
from .models import Gene


@admin.register(Gene)
class GeneAdmin(admin.ModelAdmin):
    list_display = ['id', 'symbol', 'full_name', 'chromosome', 'created_at']
    list_filter = ['chromosome', 'created_at']
    search_fields = ['symbol', 'full_name']
    readonly_fields = ['created_at']
