import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const usePosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Helper to add a toast message
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto-remove notification after 3 seconds
    setTimeout(() => {
      removeToast(id);
    }, 3000);
  };

  // Helper to remove a toast message by ID
  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Fetch all posts from the backend
  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_URL}/posts`);
      setPosts(response.data);
    } catch (err) {
      console.error(err);
      setError('Could not connect to the backend server. Make sure it is running.');
      showToast('Failed to load posts from server', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Create a new post
  const createPost = async (title, body) => {
    try {
      const response = await axios.post(`${API_URL}/posts`, { title, body });
      
      // Add new post to the top of the feed instantly
      setPosts((prev) => [response.data, ...prev]);
      showToast('Post created successfully!', 'success');
      return { success: true };
    } catch (err) {
      console.error(err);
      
      // Handover validation errors from DRF if title or body is missing (status 400)
      if (err.response && err.response.status === 400) {
        showToast('Validation failed. Check form errors.', 'error');
        return { 
          success: false, 
          validationErrors: err.response.data 
        };
      }
      
      showToast('Failed to create post.', 'error');
      return { success: false };
    }
  };

  // Delete a post by ID
  const deletePost = async (id) => {
    try {
      await axios.delete(`${API_URL}/posts/${id}`);
      
      // Update state immediately by filtering out the deleted post
      setPosts((prev) => prev.filter((post) => post.id !== id));
      showToast('Post deleted successfully.', 'success');
    } catch (err) {
      console.error(err);
      showToast('Failed to delete post.', 'error');
    }
  };

  // Load posts on page start
  useEffect(() => {
    fetchPosts();
  }, []);

  return {
    posts,
    loading,
    error,
    toasts,
    removeToast,
    fetchPosts,
    createPost,
    deletePost
  };
};
