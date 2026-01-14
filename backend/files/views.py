from rest_framework import viewsets, permissions
from .models import SharedFile
from .serializers import SharedFileSerializer

class SharedFileViewSet(viewsets.ModelViewSet):
    serializer_class = SharedFileSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        if self.request.user.role == 'ADMIN':
            return SharedFile.objects.filter(portal__owner=self.request.user)
        # Clients see files assigned to them or public files in their portal
        return SharedFile.objects.filter(client__user=self.request.user)
