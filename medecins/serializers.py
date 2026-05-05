from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Medecin

User = get_user_model()


class MedecinUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'email', 'nom', 'prenom', 'actif', 'date_creation']


class MedecinSerializer(serializers.ModelSerializer):
    user = MedecinUserSerializer(read_only=True)
    email = serializers.EmailField(write_only=True, required=False)
    nom = serializers.CharField(write_only=True, required=False)
    prenom = serializers.CharField(write_only=True, required=False)
    password = serializers.CharField(write_only=True, required=False, min_length=6)

    class Meta:
        model = Medecin
        fields = ['id', 'user', 'email', 'nom', 'prenom', 'password', 'specialite', 'telephone']

    def create(self, validated_data):
        email = validated_data.pop('email')
        nom = validated_data.pop('nom')
        prenom = validated_data.pop('prenom')
        password = validated_data.pop('password', 'medecin123')
        user = User.objects.create_user(email=email, nom=nom, prenom=prenom, password=password, role='medecin')
        return Medecin.objects.create(user=user, **validated_data)

    def update(self, instance, validated_data):
        email = validated_data.pop('email', None)
        nom = validated_data.pop('nom', None)
        prenom = validated_data.pop('prenom', None)
        validated_data.pop('password', None)
        if email:
            instance.user.email = email
        if nom:
            instance.user.nom = nom
        if prenom:
            instance.user.prenom = prenom
        instance.user.save()
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        return instance
