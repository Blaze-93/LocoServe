from django.db import models
from django.contrib.auth.models import AbstractUser

# User module
class User(AbstractUser):
    is_customer = models.BooleanField(default=False)
    is_hotel_owner = models.BooleanField(default=False)
    phone_number = models.CharField(max_length=15, blank=True, null=True)

    def __str__(self):
        role = "Owner" if self.is_hotel_owner else "Customer"
        return f"{self.username} ({role})"

# Hotel module
class Hotel(models.Model):
    # Changed 'name' to 'hotel_name' to match our DB alignment
    hotel_name = models.CharField(max_length=200)
    
    # Changed owner to OneToOneField because one owner usually has one hotel in this setup
    # If you want one owner to have many hotels, change it back to ForeignKey
    owner = models.OneToOneField(User, on_delete=models.CASCADE, related_name='hotel')
    
    address = models.TextField()
    contact_number = models.CharField(max_length=15)
    fssai_number = models.CharField(max_length=14, default='') 
    is_verified = models.BooleanField(default=False) 
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.hotel_name

# Menu module
class MenuItem(models.Model):
    hotel = models.ForeignKey(Hotel, on_delete=models.CASCADE, related_name='menu_items')
    item_name = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    price = models.DecimalField(max_digits=6, decimal_places=2)
    is_veg = models.BooleanField(default=True)
    is_available = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.item_name} - {self.hotel.hotel_name}"