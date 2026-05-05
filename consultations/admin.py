from django.contrib import admin
from .models import DossierMedical, Consultation

@admin.register(DossierMedical)
class DossierMedicalAdmin(admin.ModelAdmin):
    list_display = ['patient', 'date_creation']
    search_fields = ['patient__nom', 'patient__prenom']

@admin.register(Consultation)
class ConsultationAdmin(admin.ModelAdmin):
    list_display = ['dossier', 'medecin', 'date', 'diagnostic']
    list_filter = ['date']
    search_fields = ['medecin__nom', 'diagnostic']
