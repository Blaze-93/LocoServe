from rest_framework import serializers
from .models import Hotel, MenuItem, User

class MenuItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = MenuItem
        fields = ['id', 'item_name', 'description', 'price', 'is_veg', 'is_available']

class HotelSerializer(serializers.ModelSerializer):
    # This nesting allows the app to see the menu items INSIDE the hotel data
    menu_items = MenuItemSerializer(many=True, read_only=True)

    class Meta:
        model = Hotel
        fields = ['id', 'name', 'address', 'contact_number', 'menu_items']