from django.urls import path
from .views import RendezVousListCreateView, RendezVousDetailView

urlpatterns = [
    path('', RendezVousListCreateView.as_view(), name='rdv_list_create'),
    path('<int:pk>/', RendezVousDetailView.as_view(), name='rdv_detail'),
]
