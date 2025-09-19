from django.urls import path
from . import views
from . import models 

urlpatterns = [
    path('', views.home, name="home"),
    path('upload/', views.PhotoUploadView.as_view(), name='photo-upload'),
]

