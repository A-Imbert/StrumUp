from django.db.models.signals import post_save
from django.dispatch import receiver
from django.contrib.auth.models import User
from .models import LookGame, ListenGame


@receiver(post_save, sender=User)
def create_user_games(sender, instance, created, **kwargs):
    """
    Create 6 Game instances for a new user when they register.
    Each game will have gameNumber from 0-5 with default values.
    """
    if created:
        for game_number in range(6):
            LookGame.objects.create(
                user=instance,
                gameNumber=game_number,
                topScore=0
            )
        for game_number in range(6):
            ListenGame.objects.create(
                user=instance,
                gameNumber=game_number,
                topScore=0
            )
