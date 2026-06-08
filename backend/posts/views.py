from rest_framework import status, serializers
from rest_framework.views import APIView
from rest_framework.response import Response
from .storage import get_all_posts, add_post, delete_post

class PostSerializer(serializers.Serializer):
    """
    Serializer to validate incoming post requests.
    Since we are bypass database models, we subclass basic Serializer.
    """
    id = serializers.IntegerField(read_only=True)
    title = serializers.CharField(
        required=True, 
        allow_blank=False,
        error_messages={
            'required': 'title is required',
            'blank': 'title is required'
        }
    )
    body = serializers.CharField(
        required=True, 
        allow_blank=False,
        error_messages={
            'required': 'body is required',
            'blank': 'body is required'
        }
    )

class PostListCreateAPIView(APIView):
    """
    Handles fetching all posts and creating a new post.
    """
    def get(self, request, *args, **kwargs):
        posts = get_all_posts()
        return Response(posts, status=status.HTTP_200_OK)

    def post(self, request, *args, **kwargs):
        serializer = PostSerializer(data=request.data)
        if serializer.is_valid():
            title = serializer.validated_data['title']
            body = serializer.validated_data['body']
            new_post = add_post(title, body)
            return Response(new_post, status=status.HTTP_201_CREATED)
        
        # Returns standard DRF dictionary of validation errors (e.g. {"title": ["title is required"]})
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class PostDeleteAPIView(APIView):
    """
    Handles deleting an individual post.
    """
    def delete(self, request, post_id, *args, **kwargs):
        success = delete_post(post_id)
        if success:
            return Response(
                {"message": "Post deleted successfully"}, 
                status=status.HTTP_200_OK
            )
        else:
            return Response(
                {"error": "Post not found"}, 
                status=status.HTTP_404_NOT_FOUND
            )
