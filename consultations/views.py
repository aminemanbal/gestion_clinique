from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from django.contrib.auth import get_user_model
from .models import DossierMedical, Consultation
from .serializers import DossierMedicalSerializer, ConsultationSerializer

User = get_user_model()


class IsMedecinOrAdmin(IsAuthenticated):
    def has_permission(self, request, view):
        return super().has_permission(request, view) and request.user.role in ('admin', 'medecin')


class DossierMedicalListView(generics.ListAPIView):
    serializer_class = DossierMedicalSerializer

    def get_permissions(self):
        return [IsMedecinOrAdmin()]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'admin':
            return DossierMedical.objects.select_related('patient').all()
        return DossierMedical.objects.select_related('patient').all()


class DossierMedicalDetailView(generics.RetrieveUpdateAPIView):
    serializer_class = DossierMedicalSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role in ('admin', 'medecin'):
            return DossierMedical.objects.all()
        return DossierMedical.objects.filter(patient=user)


class MyDossierView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            dossier = DossierMedical.objects.get(patient=request.user)
            serializer = DossierMedicalSerializer(dossier)
            return Response(serializer.data)
        except DossierMedical.DoesNotExist:
            return Response({'error': 'Dossier non trouvé.'}, status=status.HTTP_404_NOT_FOUND)


class ConsultationListCreateView(generics.ListCreateAPIView):
    serializer_class = ConsultationSerializer

    def get_permissions(self):
        if self.request.method == 'POST':
            return [IsMedecinOrAdmin()]
        return [IsAuthenticated()]

    def get_queryset(self):
        dossier_id = self.kwargs.get('dossier_id')
        if dossier_id:
            return Consultation.objects.filter(dossier_id=dossier_id).select_related('medecin')
        return Consultation.objects.all().select_related('medecin')


class ConsultationDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = ConsultationSerializer
    queryset = Consultation.objects.all()
    permission_classes = [IsAuthenticated]
