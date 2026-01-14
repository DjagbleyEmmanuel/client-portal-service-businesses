from rest_framework import serializers
from .models import ProjectUpdate, Comment

class CommentSerializer(serializers.ModelSerializer):
    author_name = serializers.CharField(source='author.email', read_only=True)
    
    class Meta:
        model = Comment
        fields = ['id', 'update', 'author', 'author_name', 'content', 'created_at']
        read_only_fields = ['author', 'created_at']

class ProjectUpdateSerializer(serializers.ModelSerializer):
    comments = CommentSerializer(many=True, read_only=True)
    author_name = serializers.CharField(source='author.email', read_only=True)
    
    class Meta:
        model = ProjectUpdate
        fields = ['id', 'portal', 'client', 'title', 'content', 'attachment', 'created_at', 'author', 'author_name', 'comments']
        read_only_fields = ['author', 'created_at']
