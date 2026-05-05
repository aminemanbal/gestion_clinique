from django.urls import path
from .views import MedecinListCreateView, MedecinDetailView

urlpatterns = [
    path('', MedecinListCreateView.as_view(), name='medecin_list_create'),
    path('<int:pk>/', MedecinDetailView.as_view(), name='medecin_detail'),
]
