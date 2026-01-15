from django.contrib.auth import authenticate
from django.shortcuts import render, HttpResponse
from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken

from .serializers import UserSerializer

# Create your views here.
class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        try:
            serializer = UserSerializer(data=request.data)
            if serializer.is_valid():
                user = serializer.save()
                return Response({
                    'message': 'Пользователь успешно создан!',
                    'user': serializer.data},
                                status=status.HTTP_201_CREATED)
            else:
                return Response({
                    'error': serializer.errors
                }, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({'message': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        try:
            username = request.data.get("username")
            password = request.data.get("password")

            if not username or not password:
                return Response({
                    "message": "Необходимо указать логин и пароль"
                }, status=status.HTTP_400_BAD_REQUEST)

            user = authenticate(username=username, password=password)

            if user:
                refresh_token = RefreshToken.for_user(user)
                serializer = UserSerializer(user)

                return Response({
                    'message': 'Успешный вход',
                    'access_token': str(refresh_token.access_token),
                    'refresh': str(refresh_token),
                    'user': serializer.data
                })
            else:
                return Response({
                    "message": "Неверное имя пользователя или пароль"
                }, status=status.HTTP_401_UNAUTHORIZED)
        except Exception as e:
            return Response({
                "message": "Ошибка сервера"
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
