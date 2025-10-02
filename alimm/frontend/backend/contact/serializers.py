from rest_framework import serializers
from .models import ContactMessage
 
class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['name', 'email', 'message', 'call_me', 'phone', 'call_time', 'attachment'] 