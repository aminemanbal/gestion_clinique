from django.urls import path
from .views import PatientListCreateView, PatientDetailView, MyPatientProfileView

urlpatterns = [
    path('', PatientListCreateView.as_view(), name='patient_list_create'),
    path('<int:pk>/', PatientDetailView.as_view(), name='patient_detail'),
    path('me/', MyPatientProfileView.as_view(), name='my_patient_profile'),
]
