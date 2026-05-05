from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Patient
from .serializers import PatientSerializer


class IsAdmin(IsAuthenticated):
    def has_permission(self, request, view):
        return super().has_permission(request, view) and request.user.role == 'admin'


class IsMedecinOrAdmin(IsAuthenticated):
    def has_permission(self, request, view):
        return super().has_permission(request, view) and request.user.role in ('admin', 'medecin')


class PatientListCreateView(generics.ListCreateAPIView):
    serializer_class = PatientSerializer

    def get_permissions(self):
        if self.request.method == 'POST':
            return [IsAdmin()]
        return [IsMedecinOrAdmin()]

    def get_queryset(self):
        return Patient.objects.select_related('user').all().order_by('-user__date_creation')


class PatientDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = PatientSerializer
    queryset = Patient.objects.select_related('user').all()

    def get_permissions(self):
        if self.request.method in ('PUT', 'PATCH', 'DELETE'):
            return [IsAdmin()]
        return [IsMedecinOrAdmin()]

    def destroy(self, request, *args, **kwargs):
        patient = self.get_object()
        user = patient.user
        patient.delete()
        user.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class MyPatientProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = PatientSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return Patient.objects.get(user=self.request.user)
