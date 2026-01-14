from django.db import models
from clients.models import ClientProfile
from portals.models import Portal

class SharedFile(models.Model):
    portal = models.ForeignKey(Portal, on_delete=models.CASCADE, related_name='files')
    client = models.ForeignKey(ClientProfile, on_delete=models.SET_NULL, null=True, blank=True, related_name='files')
    name = models.CharField(max_length=255)
    file = models.FileField(upload_to='shared_files/')
    folder_name = models.CharField(max_length=255, default='General')
    is_public = models.BooleanField(default=False)
    expires_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name
