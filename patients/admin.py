from django.contrib import admin
from .models import Patient

@admin.register(Patient)
class PatientAdmin(admin.ModelAdmin):
    list_display = ['user', 'date_naissance', 'sexe', 'telephone']
    search_fields = ['user__nom', 'user__prenom', 'user__email']
