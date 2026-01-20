from rest_framework import serializers
from .models import Report


class ReportSerializer(serializers.ModelSerializer):
    class Meta:
        model = Report
        fields = [
            "id",
            "center",
            "medicare",
            "not_medicare",
            "frustrated",
            "retirement",
            "urdu",
            "poa",
            "total",
            "created_at",
        ]
        read_only_fields = ["total", "created_at"]
