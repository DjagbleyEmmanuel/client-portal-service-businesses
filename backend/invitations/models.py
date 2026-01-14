import uuid
from django.db import models
from django.utils import timezone
from datetime import timedelta

class Invitation(models.Model):
    token = models.UUIDField(default=uuid.uuid4, editable=False, unique=True)
    email = models.EmailField()
    portal = models.ForeignKey('portals.Portal', on_delete=models.CASCADE, related_name='invitations')
    role = models.CharField(max_length=10, choices=(('ADMIN', 'Admin'), ('CLIENT', 'Client')), default='CLIENT')
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()
    used = models.BooleanField(default=False)

    def save(self, *args, **kwargs):
        if not self.expires_at:
            self.expires_at = timezone.now() + timedelta(days=7)
        super().save(*args, **kwargs)

    def is_valid(self):
        return not self.used and self.expires_at > timezone.now()

    def __str__(self):
        return f"Invite for {self.email} to {self.portal.name}"
