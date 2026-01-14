from rest_framework import viewsets, permissions
from .models import Portal
from .serializers import PortalSerializer

class PortalViewSet(viewsets.ModelViewSet):
    serializer_class = PortalSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Portal.objects.filter(owner=self.request.user)

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)
