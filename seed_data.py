"""
Run with: python manage.py shell < seed_data.py
OR:       python seed_data.py (needs Django setup)
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from django.contrib.auth import get_user_model
from patients.models import Patient
from medecins.models import Medecin
from rendezvous.models import RendezVous
from consultations.models import DossierMedical, Consultation
from datetime import date, time

User = get_user_model()

print("Création des utilisateurs...")

# Admin
if not User.objects.filter(email='admin@clinique.ma').exists():
    admin = User.objects.create_superuser(
        email='admin@clinique.ma',
        nom='Admin',
        prenom='Super',
        password='admin123'
    )
    print(f"  Admin créé: {admin.email}")
else:
    admin = User.objects.get(email='admin@clinique.ma')
    print(f"  Admin déjà existant: {admin.email}")

# Médecins
medecins_data = [
    {'email': 'drbenali@clinique.ma', 'nom': 'Benali', 'prenom': 'Karim', 'specialite': 'Cardiologie', 'telephone': '0522001122'},
    {'email': 'drboudiaf@clinique.ma', 'nom': 'Boudiaf', 'prenom': 'Sara', 'specialite': 'Pédiatrie', 'telephone': '0522003344'},
    {'email': 'drziani@clinique.ma', 'nom': 'Ziani', 'prenom': 'Omar', 'specialite': 'Neurologie', 'telephone': '0522005566'},
]

created_medecins = []
for m in medecins_data:
    if not User.objects.filter(email=m['email']).exists():
        user = User.objects.create_user(
            email=m['email'], nom=m['nom'], prenom=m['prenom'],
            password='medecin123', role='medecin'
        )
        medecin = Medecin.objects.create(user=user, specialite=m['specialite'], telephone=m['telephone'])
        created_medecins.append(medecin)
        print(f"  Médecin créé: Dr. {user.full_name}")
    else:
        medecin = Medecin.objects.get(user__email=m['email'])
        created_medecins.append(medecin)
        print(f"  Médecin déjà existant: {m['email']}")

# Patients
patients_data = [
    {'email': 'ahmed@email.ma', 'nom': 'Amrani', 'prenom': 'Ahmed', 'date_naissance': date(1990, 5, 15), 'sexe': 'M', 'telephone': '0661112233', 'adresse': 'Casablanca'},
    {'email': 'fatima@email.ma', 'nom': 'Cherif', 'prenom': 'Fatima', 'date_naissance': date(1985, 3, 20), 'sexe': 'F', 'telephone': '0662445566', 'adresse': 'Rabat'},
    {'email': 'youcef@email.ma', 'nom': 'Hadj', 'prenom': 'Youcef', 'date_naissance': date(2000, 8, 10), 'sexe': 'M', 'telephone': '0663778899', 'adresse': 'Fès'},
]

created_patients = []
for p in patients_data:
    if not User.objects.filter(email=p['email']).exists():
        user = User.objects.create_user(
            email=p['email'], nom=p['nom'], prenom=p['prenom'],
            password='patient123', role='patient'
        )
        patient = Patient.objects.create(
            user=user, date_naissance=p['date_naissance'],
            sexe=p['sexe'], telephone=p['telephone'], adresse=p['adresse']
        )
        DossierMedical.objects.create(patient=user)
        created_patients.append((user, patient))
        print(f"  Patient créé: {user.full_name}")
    else:
        user = User.objects.get(email=p['email'])
        patient = Patient.objects.get(user=user)
        created_patients.append((user, patient))
        print(f"  Patient déjà existant: {p['email']}")

# Rendez-vous
if created_patients and created_medecins:
    rdv_data = [
        {'patient': created_patients[0][0], 'medecin': created_medecins[0].user, 'date': date(2026, 5, 10), 'heure': time(9, 0), 'statut': 'confirme', 'motif': 'Consultation cardiaque'},
        {'patient': created_patients[1][0], 'medecin': created_medecins[1].user, 'date': date(2026, 5, 11), 'heure': time(10, 30), 'statut': 'en_attente', 'motif': 'Suivi pédiatrique'},
        {'patient': created_patients[2][0], 'medecin': created_medecins[2].user, 'date': date(2026, 5, 12), 'heure': time(14, 0), 'statut': 'confirme', 'motif': 'Maux de tête'},
    ]
    for r in rdv_data:
        rdv, created = RendezVous.objects.get_or_create(
            patient=r['patient'], medecin=r['medecin'], date=r['date'],
            defaults={'heure': r['heure'], 'statut': r['statut'], 'motif': r['motif']}
        )
        if created:
            print(f"  RDV cree: {r['patient'].full_name} -> Dr.{r['medecin'].full_name}")

# Consultations
print("\nConsultations...")
for user, patient in created_patients[:2]:
    try:
        dossier = DossierMedical.objects.get(patient=user)
        if not Consultation.objects.filter(dossier=dossier).exists():
            Consultation.objects.create(
                dossier=dossier,
                medecin=created_medecins[0].user,
                diagnostic='Bilan de santé normal',
                notes='Aucun problème détecté. Revenir dans 6 mois.'
            )
            print(f"  Consultation créée pour {user.full_name}")
    except DossierMedical.DoesNotExist:
        pass

print("\n=== Données de test créées avec succès! ===")
print("\nComptes disponibles:")
print("  Admin:    admin@clinique.ma     / admin123")
print("  Medecin:  drbenali@clinique.ma  / medecin123")
print("  Medecin:  drboudiaf@clinique.ma / medecin123")
print("  Patient:  ahmed@email.ma        / patient123")
print("  Patient:  fatima@email.ma       / patient123")
