from django.shortcuts import render
from django.contrib.auth.models import User
from rest_framework import generics, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework import status
from .serializers import UserSerializer, LookGameSerializer, ListenGameSerializer
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import LookGame, ListenGame
from django.conf import settings


class CreateUserView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return LookGame.objects.filter(user=self.request.user)


class LookGameViewSet(viewsets.ModelViewSet):
    queryset = LookGame.objects.all()
    serializer_class = LookGameSerializer
    
    def get_permissions(self):
        if settings.DEBUG:
            return [AllowAny()]
        return [IsAuthenticated()]
    
    def get_queryset(self):
        return LookGame.objects.filter(user=self.request.user)


class ListenGameViewSet(viewsets.ModelViewSet):
    queryset = ListenGame.objects.all()
    serializer_class = ListenGameSerializer
    
    def get_permissions(self):
        if settings.DEBUG:
            return [AllowAny()]
        return [IsAuthenticated()]
    
    def get_queryset(self):
        return ListenGame.objects.filter(user=self.request.user)
