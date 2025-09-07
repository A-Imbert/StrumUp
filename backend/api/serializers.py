from django.contrib.auth.models import User
from rest_framework import serializers
from .models import *



class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "password"]
        extra_kwargs = {"password": {"write_only": True}}

    def create(self, validated_data):
        print(validated_data)
        user = User.objects.create_user(**validated_data)
        return user
    

class LookGameSerializer(serializers.ModelSerializer):
    class Meta:
        model = LookGame
        fields = ["id", "user", "topScore", "gameNumber"]
        read_only_fields = ["id", "user", "gameNumber"]

    def update(self, instance, validated_data):
        instance.topScore = validated_data.get('topScore', instance.topScore)
        instance.save()
        return instance


class ListenGameSerializer(serializers.ModelSerializer):
    class Meta:
        model = ListenGame
        fields = ["id", "user", "topScore", "gameNumber"]
        read_only_fields = ["id", "user", "gameNumber"]

    def update(self, instance, validated_data):
        instance.topScore = validated_data.get('topScore', instance.topScore)
        instance.save()
        return instance