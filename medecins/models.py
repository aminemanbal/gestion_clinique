from django.db import models
from django.conf import settings


class Medecin(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='medecin_profile')
    specialite = models.CharField(max_length=100)
    telephone = models.CharField(max_length=20, blank=True)

    def __str__(self):
        return f'Dr. {self.user.full_name} - {self.specialite}'
