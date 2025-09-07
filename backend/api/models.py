from django.db import models
from django.contrib.auth.models import User


class LookGame(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="look_games")
    gameNumber = models.IntegerField()
    topScore = models.IntegerField()

class ListenGame(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="listen_games")
    gameNumber = models.IntegerField()
    topScore = models.IntegerField()

