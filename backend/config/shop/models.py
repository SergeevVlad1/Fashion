from django.db import models
from django.contrib.auth.models import AbstractUser


class User(AbstractUser): 
    name = models.CharField(max_length=32)
    second_name = models.CharField(max_length=32)
    email = models.EmailField(max_length=32, unique=True)
    phone = models.CharField(max_length=32)
    is_agree = models.BooleanField(default=False)

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["username"]

class Item(models.Model):
    size_choice = {
        S: S,
        M: M,
        X: X,
        L: L
    }
    size = models.CharField(max_length=32, choices=size_choice, default=1)
    photo = models.ImageField(upload_to='images')
    name = models.CharField(max_length=64)
    desrition = models.TextField(max_length=256)
    price = models.IntegerChoices()
    user = models.ForeignKey(User, on_delete=models.CASCADE)