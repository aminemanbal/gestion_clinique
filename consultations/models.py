from django.db import models
from django.conf import settings


class DossierMedical(models.Model):
    patient = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='dossier_medical')
    historique = models.TextField(blank=True)
    date_creation = models.DateField(auto_now_add=True)

    def __str__(self):
        return f'Dossier de {self.patient.full_name}'


class Consultation(models.Model):
    dossier = models.ForeignKey(DossierMedical, on_delete=models.CASCADE, related_name='consultations')
    medecin = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='consultations_realisees')
    rendezvous = models.OneToOneField('rendezvous.RendezVous', on_delete=models.SET_NULL, null=True, blank=True, related_name='consultation')
    date = models.DateField(auto_now_add=True)
    diagnostic = models.TextField(blank=True)
    notes = models.TextField(blank=True)

    class Meta:
        ordering = ['-date']

    def __str__(self):
        return f'Consultation du {self.date} - Dr.{self.medecin.full_name}'
