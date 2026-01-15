from django.db import models
from django.contrib.auth.models import AbstractUser

# Create your models here.
class User(AbstractUser):
    class Role(models.TextChoices):
        CHILD = 'student', 'ученик'
        TEACHER = 'teacher', 'учитель'

    role = models.CharField(max_length=10, choices=Role.choices)

    class Mete:
        verbose_name = 'Пользователь'
        verbose_name_plural = 'Пользователи'

    def __str__(self):
        return f'{self.username} - {self.role}'
