from django.urls import path
from .views import create_report, list_reports

urlpatterns = [
    path("create/", create_report),
    path("list/", list_reports),
]
