from django.db.models import Sum, Max
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Report
from .serializers import ReportSerializer


@api_view(["POST"])
def create_report(request):
    """
    Accepts a single report payload or an array of reports. Each payload represents the metrics
    for a centre at a given point in time. Saving returns a friendly confirmation along with the
    number of records persisted so the frontend can confirm the sync.
    """

    data = request.data
    is_many = isinstance(data, list)
    serializer = ReportSerializer(data=data, many=is_many)
    serializer.is_valid(raise_exception=True)
    serializer.save()

    saved_count = len(serializer.data) if is_many else 1
    return Response(
        {
            "message": "Data saved successfully",
            "records_saved": saved_count,
        },
        status=status.HTTP_201_CREATED,
    )


@api_view(["GET"])
def list_reports(request):
    reports = Report.objects.all()  # ordering handled in model Meta
    serializer = ReportSerializer(reports, many=True)

    aggregates = reports.aggregate(overall_total=Sum("total"))
    centers = (
        Report.objects.values("center")
        .annotate(total=Sum("total"), last_saved=Max("created_at"))
        .order_by("center")
    )

    summary = {
        "overall_total": aggregates["overall_total"] or 0,
        "centers": [
            {
                "center": item["center"],
                "total": item["total"] or 0,
                "last_saved": item["last_saved"],
            }
            for item in centers
        ],
    }

    return Response({"reports": serializer.data, "summary": summary})
