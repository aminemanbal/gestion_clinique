from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import RendezVous
from .serializers import RendezVousSerializer


class RendezVousListCreateView(generics.ListCreateAPIView):
    serializer_class = RendezVousSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'admin':
            return RendezVous.objects.select_related('patient', 'medecin').all()
        if user.role == 'medecin':
            return RendezVous.objects.select_related('patient', 'medecin').filter(medecin=user)
        return RendezVous.objects.select_related('patient', 'medecin').filter(patient=user)

    def perform_create(self, serializer):
        user = self.request.user
        if user.role == 'patient':
            serializer.save(patient=user)
        else:
            serializer.save()


class RendezVousDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = RendezVousSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'admin':
            return RendezVous.objects.all()
        if user.role == 'medecin':
            return RendezVous.objects.filter(medecin=user)
        return RendezVous.objects.filter(patient=user)

    def partial_update(self, request, *args, **kwargs):
        kwargs['partial'] = True
        return self.update(request, *args, **kwargs)
