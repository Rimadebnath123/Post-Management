from django.urls import path
from .views import PostListCreateAPIView, PostDeleteAPIView

urlpatterns = [
    # Support direct /posts URL endpoint
    path('posts', PostListCreateAPIView.as_view(), name='post-list-create'),
    path('posts/<int:post_id>', PostDeleteAPIView.as_view(), name='post-delete'),
]
