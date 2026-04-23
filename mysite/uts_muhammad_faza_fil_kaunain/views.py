from django.shortcuts import render
from django.http import HttpResponse

def home(request):
    return HttpResponse("Hallo, ini project uts saya")

def home(request):
    return render(request, 'index.html')



# Create your views here.
