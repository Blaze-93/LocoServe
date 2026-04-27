# from django.contrib import admin

# # Register your models here.
# from django.contrib import admin
# from .models import User, Hotel, MenuItem

# admin.site.register(User)
# admin.site.register(Hotel)
# admin.site.register(MenuItem)


from django.contrib import admin
from .models import User, Hotel, MenuItem

# Basic registration for User and MenuItem
admin.site.register(User)
admin.site.register(MenuItem)

# Enhanced registration for Hotel to match your new database columns
@admin.register(Hotel)
class HotelAdmin(admin.ModelAdmin):
    # This tells Django exactly which columns to show in the list
    list_display = ('hotel_name', 'owner', 'fssai_number', 'is_verified', 'created_at')
    
    # This allows you to click the 'is_verified' checkbox directly in the list
    list_editable = ('is_verified',)
    
    # Adds a search bar for the hotel name
    search_fields = ('hotel_name',)