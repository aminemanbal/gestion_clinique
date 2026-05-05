from django.urls import path
from .views import (
    DossierMedicalListView, DossierMedicalDetailView, MyDossierView,
    ConsultationListCreateView, ConsultationDetailView
)

urlpatterns = [
    path('dossiers/', DossierMedicalListView.as_view(), name='dossier_list'),
    path('dossiers/me/', MyDossierView.as_view(), name='my_dossier'),
    path('dossiers/<int:pk>/', DossierMedicalDetailView.as_view(), name='dossier_detail'),
    path('dossiers/<int:dossier_id>/consultations/', ConsultationListCreateView.as_view(), name='consultation_list_create'),
    path('consultations/', ConsultationListCreateView.as_view(), name='consultation_list'),
    path('consultations/<int:pk>/', ConsultationDetailView.as_view(), name='consultation_detail'),
]
