from django.db import models
from django.conf import settings

class Portal(models.Model):
    FONT_CHOICES = (
        ('Inter', 'Inter'),
        ('Roboto', 'Roboto'),
        ('Open Sans', 'Open Sans'),
        ('Poppins', 'Poppins'),
        ('Montserrat', 'Montserrat'),
    )
    
    owner = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='portals')
    name = models.CharField(max_length=255)
    subdomain = models.SlugField(unique=True)
    logo = models.ImageField(upload_to='logos/', blank=True, null=True)
    favicon = models.ImageField(upload_to='favicons/', blank=True, null=True)
    primary_color = models.CharField(max_length=7, default='#3B82F6')  # Blue
    secondary_color = models.CharField(max_length=7, default='#10B981')  # Green
    font_family = models.CharField(max_length=50, choices=FONT_CHOICES, default='Inter')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name
