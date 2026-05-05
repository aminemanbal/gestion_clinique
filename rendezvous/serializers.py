from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import RendezVous

User = get_user_model()


class UserMinimalSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'nom', 'prenom', 'email']


class RendezVousSerializer(serializers.ModelSerializer):
    patient_detail = UserMinimalSerializer(source='patient', read_only=True)
    medecin_detail = UserMinimalSerializer(source='medecin', read_only=True)
    patient = serializers.PrimaryKeyRelatedField(queryset=User.objects.filter(role='patient'))
    medecin = serializers.PrimaryKeyRelatedField(queryset=User.objects.filter(role='medecin'))

    class Meta:
        model = RendezVous
        fields = ['id', 'patient', 'medecin', 'patient_detail', 'medecin_detail',
                  'date', 'heure', 'statut', 'motif', 'created_at']
        read_only_fields = ['created_at']
