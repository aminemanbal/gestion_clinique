from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Medecin
from .serializers import MedecinSerializer


class IsAdmin(IsAuthenticated):
    def has_permission(self, request, view):
        return super().has_permission(request, view) and request.user.role == 'admin'


class MedecinListCreateView(generics.ListCreateAPIView):
    serializer_class = MedecinSerializer

    def get_permissions(self):
        if self.request.method == 'POST':
            return [IsAdmin()]
        return [IsAuthenticated()]

    def get_queryset(self):
        return Medecin.objects.select_related('user').all().order_by('user__nom')


class MedecinDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = MedecinSerializer
    queryset = Medecin.objects.select_related('user').all()

    def get_permissions(self):
        if self.request.method in ('PUT', 'PATCH', 'DELETE'):
            return [IsAdmin()]
        return [IsAuthenticated()]

    def destroy(self, request, *args, **kwargs):
        medecin = self.get_object()
        user = medecin.user
        medecin.delete()
        user.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
