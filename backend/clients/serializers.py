from rest_framework import serializers
from .models import ClientProfile
from users.serializers import UserSerializer

class ClientProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    
    class Meta:
        model = ClientProfile
        fields = ('id', 'user', 'portal', 'business_name', 'address', 'created_at')
        read_only_fields = ('created_at',)
