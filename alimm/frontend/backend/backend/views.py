from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from contact.models import ContactMessage
from contact.serializers import ContactMessageSerializer
from django.shortcuts import render

@api_view(['POST'])
def contact_api_view(request):
    serializer = ContactMessageSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(
            {'message': 'Сообщение успешно отправлено'},
            status=status.HTTP_201_CREATED
        )
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

def index(request):
    return render(request, 'index.html') 