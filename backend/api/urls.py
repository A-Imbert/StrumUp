from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import LookGameViewSet, ListenGameViewSet

router = DefaultRouter()
router.register(r'look-games', LookGameViewSet)
router.register(r'listen-games', ListenGameViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
