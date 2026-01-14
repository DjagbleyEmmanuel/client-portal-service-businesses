from django.db import models
from django.conf import settings
from portals.models import Portal

class ClientProfile(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='client_profile')
    portal = models.ForeignKey(Portal, on_delete=models.CASCADE, related_name='clients')
    business_name = models.CharField(max_length=255, blank=True)
    address = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.email} - {self.portal.name}"
