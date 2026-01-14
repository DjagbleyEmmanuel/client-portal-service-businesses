from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Invitation
from .serializers import InvitationSerializer
from users.models import User
from django.shortcuts import get_object_or_404

class InvitationViewSet(viewsets.ModelViewSet):
    queryset = Invitation.objects.all()
    serializer_class = InvitationSerializer

    def get_permissions(self):
        if self.action in ['validate', 'accept']:
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticated()]

    def perform_create(self, serializer):
        # Ensure only admins can create invitations
        if self.request.user.role != 'ADMIN':
            return Response({"error": "Forbidden"}, status=status.HTTP_403_FORBIDDEN)
        serializer.save()

    @action(detail=False, methods=['get'])
    def validate(self, request):
        token = request.query_params.get('token')
        invitation = get_object_or_404(Invitation, token=token)
        
        if not invitation.is_valid():
            return Response({"error": "Invitation is invalid or expired"}, status=status.HTTP_400_BAD_REQUEST)
            
        return Response({
            "email": invitation.email,
            "portal_name": invitation.portal.name,
            "role": invitation.role
        })

    @action(detail=False, methods=['post'])
    def accept(self, request):
        token = request.data.get('token')
        password = request.data.get('password')
        username = request.data.get('username')
        
        invitation = get_object_or_404(Invitation, token=token)
        
        if not invitation.is_valid():
            return Response({"error": "Invitation is invalid or expired"}, status=status.HTTP_400_BAD_REQUEST)

        # Create the user
        if User.objects.filter(email=invitation.email).exists():
             return Response({"error": "User with this email already exists"}, status=status.HTTP_400_BAD_REQUEST)

        user = User.objects.create_user(
            email=invitation.email,
            username=username or invitation.email.split('@')[0],
            password=password,
            role=invitation.role,
            is_active=True,
            is_verified=True
        )

        invitation.used = True
        invitation.save()

        return Response({"message": "Account created successfully"}, status=status.HTTP_201_CREATED)
