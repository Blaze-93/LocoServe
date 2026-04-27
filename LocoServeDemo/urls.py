"""
URL configuration for LocoServeDemo project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
# from django.urls import path
from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter

# from LocoServeApp import views # Import the whole file
from LocoServeApp.views import HotelViewSet, login_view, register_user
# from .router import router      # Keep your router import

# The Router automatically creates the /hotels/ and /hotels/id/ URLs for us
router = DefaultRouter()
# router.register(r'hotels', views.HotelViewSet)
router.register(r'hotels', HotelViewSet)



urlpatterns = [
    path('admin/', admin.site.urls),
    
    # 1. Specific manual paths FIRST
    path('api/login/', login_view, name='login'),
    path('api/register/', register_user, name='register'),
    
    # 2. General router paths LAST
    path('api/', include(router.urls)), 
]
