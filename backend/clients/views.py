from rest_framework import viewsets, permissions
from .models import ClientProfile
from .serializers import ClientProfileSerializer

class ClientProfileViewSet(viewsets.ModelViewSet):
    serializer_class = ClientProfileSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # Admins see clients in their portals, Clients see their own profile
        if self.request.user.role == 'ADMIN':
            return ClientProfile.objects.filter(portal__owner=self.request.user)
        return ClientProfile.objects.filter(user=self.request.user)
