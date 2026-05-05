from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import DossierMedical, Consultation

User = get_user_model()


class ConsultationSerializer(serializers.ModelSerializer):
    medecin_nom = serializers.SerializerMethodField()

    class Meta:
        model = Consultation
        fields = ['id', 'dossier', 'medecin', 'medecin_nom', 'rendezvous', 'date', 'diagnostic', 'notes']
        read_only_fields = ['date', 'medecin_nom']

    def get_medecin_nom(self, obj):
        return obj.medecin.full_name if obj.medecin else ''

    def create(self, validated_data):
        validated_data['medecin'] = self.context['request'].user
        return super().create(validated_data)


class DossierMedicalSerializer(serializers.ModelSerializer):
    consultations = ConsultationSerializer(many=True, read_only=True)
    patient_nom = serializers.SerializerMethodField()

    class Meta:
        model = DossierMedical
        fields = ['id', 'patient', 'patient_nom', 'historique', 'date_creation', 'consultations']
        read_only_fields = ['date_creation', 'patient_nom', 'consultations']

    def get_patient_nom(self, obj):
        return obj.patient.full_name
