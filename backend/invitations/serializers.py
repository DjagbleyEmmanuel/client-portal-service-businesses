from rest_framework import serializers
from .models import Invitation

class InvitationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Invitation
        fields = ['id', 'token', 'email', 'portal', 'role', 'created_at', 'expires_at', 'used']
        read_only_fields = ['id', 'token', 'created_at', 'expires_at', 'used']
