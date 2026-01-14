from rest_framework import serializers
from .models import Portal

class PortalSerializer(serializers.ModelSerializer):
    class Meta:
        model = Portal
        fields = ('id', 'owner', 'name', 'subdomain', 'logo', 'primary_color', 'created_at')
        read_only_fields = ('owner', 'created_at')
