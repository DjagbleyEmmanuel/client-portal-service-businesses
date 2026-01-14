from rest_framework import viewsets, permissions
from .models import ProjectUpdate, Comment
from .serializers import ProjectUpdateSerializer, CommentSerializer

class ProjectUpdateViewSet(viewsets.ModelViewSet):
    serializer_class = ProjectUpdateSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'ADMIN':
            return ProjectUpdate.objects.filter(portal__owner=user)
        # Clients only see updates for their portal
        return ProjectUpdate.objects.filter(portal__clients__user=user)

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)

class CommentViewSet(viewsets.ModelViewSet):
    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        # Logic to restrict comments visibility
        return Comment.objects.all() # Placeholder

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)
