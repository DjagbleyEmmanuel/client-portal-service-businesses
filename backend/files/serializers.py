from rest_framework import serializers
from .models import SharedFile

class SharedFileSerializer(serializers.ModelSerializer):
    class Meta:
        model = SharedFile
        fields = ('id', 'portal', 'client', 'name', 'file', 'folder_name', 'is_public', 'expires_at', 'created_at')
        read_only_fields = ('created_at',)
