from django.shortcuts import render

from rest_framework import viewsets
from .models import Hotel
from .serializers import HotelSerializer

from django.contrib.auth import authenticate
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json

# from django.contrib.auth.models import User
from django.contrib.auth import get_user_model
User = get_user_model() # This automatically finds 'LocoServeApp.User'
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny

# Create your views here.
class HotelViewSet(viewsets.ReadOnlyModelViewSet):
    """
    This view automatically provides a 'list' of all hotels
    and 'detail' for a single hotel for the mobile app.
    """
    queryset = Hotel.objects.all()
    serializer_class = HotelSerializer


@csrf_exempt # Add this here!
@api_view(['POST'])
def register_user(request):
    username = request.data.get('username')
    email = request.data.get('email')
    password = request.data.get('password')
    # Grab the new flag from the mobile app (defaults to False if not sent)
    is_hotel_owner = request.data.get('is_hotel_owner', False)

    if not username or not password or not email:
        return Response({'error': 'Please provide all fields'}, status=status.HTTP_400_BAD_REQUEST)

    if User.objects.filter(username=username).exists():
        return Response({'error': 'Username already exists'}, status=status.HTTP_400_BAD_REQUEST)

    # Pass the flag into the create_user method
    user = User.objects.create_user(
        username=username, 
        email=email, 
        password=password,
        is_hotel_owner=is_hotel_owner,
        is_customer=not is_hotel_owner # Logic: If not owner, then customer
    )
    
    return Response({'message': 'User registered successfully!'}, status=status.HTTP_201_CREATED)



@api_view(['POST'])
@permission_classes([AllowAny]) # This ensures DRF doesn't block it
@csrf_exempt
def login_view(request):
    # DRF wraps the request, so we use request.data instead of json.loads
    username = request.data.get('username')
    password = request.data.get('password')
    
    user = authenticate(username=username, password=password)
    
    if user is not None:
        return JsonResponse({
            "message": "Login Successful",
            "is_customer": user.is_customer,
            "is_hotel_owner": user.is_hotel_owner,
            "username": user.username
        }, status=200)
    else:
        return JsonResponse({"message": "Invalid Credentials"}, status=401)
    
# views.py
@csrf_exempt
@api_view(['POST'])
@permission_classes([AllowAny]) # Or IsAuthenticated if you have tokens setup
def setup_kitchen(request):
    user_id = request.data.get('user_id') # We'll send this from the app
    try:
        user = User.objects.get(id=user_id)
        Hotel.objects.create(
            owner=user,
            hotel_name=request.data.get('hotel_name'),
            address=request.data.get('address'),
            contact_number=request.data.get('contact_number'),
            fssai_number=request.data.get('fssai_number'),
        )
        return JsonResponse({"message": "Kitchen Setup Successful!"}, status=201)
    except Exception as e:
        return JsonResponse({"error": str(e)}, status=400)