from django.db import models


class Report(models.Model):
    center = models.CharField(max_length=120)
    medicare = models.PositiveIntegerField(default=0)
    not_medicare = models.PositiveIntegerField(default=0)
    frustrated = models.PositiveIntegerField(default=0)
    retirement = models.PositiveIntegerField(default=0)
    urdu = models.PositiveIntegerField(default=0)
    poa = models.PositiveIntegerField(default=0)
    total = models.PositiveIntegerField(default=0, editable=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        indexes = [
            models.Index(fields=["center", "created_at"], name="report_center_created_idx"),
        ]

    def save(self, *args, **kwargs):
        self.total = (
            (self.medicare or 0)
            + (self.not_medicare or 0)
            + (self.frustrated or 0)
            + (self.retirement or 0)
            + (self.urdu or 0)
            + (self.poa or 0)
        )
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.center} - {self.total}"
