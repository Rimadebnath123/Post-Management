from django.urls import path, include

# Route all incoming requests to the posts app routing config
urlpatterns = [
    path('', include('posts.urls')),
]
