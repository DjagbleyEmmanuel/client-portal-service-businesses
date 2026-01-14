from django.db import models
from django.conf import settings

class ProjectUpdate(models.Model):
    portal = models.ForeignKey('portals.Portal', on_delete=models.CASCADE, related_name='updates')
    client = models.ForeignKey('clients.ClientProfile', on_delete=models.CASCADE, related_name='updates', null=True, blank=True)
    title = models.CharField(max_length=255)
    content = models.TextField()
    attachment = models.FileField(upload_to='updates/', null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    author = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True)

    def __str__(self):
        return f"{self.title} - {self.portal.name}"

class Comment(models.Model):
    update = models.ForeignKey(ProjectUpdate, on_delete=models.CASCADE, related_name='comments')
    author = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Comment by {self.author.email} on {self.update.title}"
