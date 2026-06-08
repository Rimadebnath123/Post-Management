import React, { useState } from 'react';

export default function PostForm({ onCreatePost }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    
    // Client-side quick validation
    const localErrors = {};
    if (!title.trim()) {
      localErrors.title = 'Title is required';
    }
    if (!body.trim()) {
      localErrors.body = 'Body content is required';
    }

    if (Object.keys(localErrors).length > 0) {
      setErrors(localErrors);
      return;
    }

    setIsSubmitting(true);
    
    // Call the parent handler which triggers the API
    const result = await onCreatePost(title.trim(), body.trim());
    
    setIsSubmitting(false);
    
    if (result.success) {
      // Clear form on success
      setTitle('');
      setBody('');
    } else if (result.validationErrors) {
      // Map DRF API validation error format to local input errors state
      const apiErrors = {};
      Object.keys(result.validationErrors).forEach((key) => {
        // DRF error payload format: { field: ["error message"] }
        apiErrors[key] = result.validationErrors[key][0];
      });
      setErrors(apiErrors);
    }
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-md shadow-lg">
      <h2 className="text-xl font-semibold text-white mb-5 flex items-center gap-2">
        <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
        Write a New Post
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title Input */}
        <div>
          <label htmlFor="title-input" className="block text-sm font-medium text-slate-400 mb-1">
            Title
          </label>
          <input
            id="title-input"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) setErrors((prev) => ({ ...prev, title: null }));
            }}
            placeholder="Give your post a title..."
            className={`w-full bg-slate-950/80 border text-slate-100 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 transition-all placeholder:text-slate-600
              ${errors.title 
                ? 'border-rose-500/50 focus:ring-rose-500/30' 
                : 'border-slate-800 focus:border-indigo-500 focus:ring-indigo-500/20'
              }`}
          />
          {errors.title && (
            <p className="mt-1 text-xs text-rose-400 flex items-center gap-1">
              <span>●</span> {errors.title}
            </p>
          )}
        </div>

        {/* Body Textarea */}
        <div>
          <label htmlFor="body-input" className="block text-sm font-medium text-slate-400 mb-1">
            Body Content
          </label>
          <textarea
            id="body-input"
            value={body}
            onChange={(e) => {
              setBody(e.target.value);
              if (errors.body) setErrors((prev) => ({ ...prev, body: null }));
            }}
            placeholder="Share your thoughts with the world..."
            rows="4"
            className={`w-full bg-slate-950/80 border text-slate-100 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 transition-all placeholder:text-slate-600 resize-none
              ${errors.body 
                ? 'border-rose-500/50 focus:ring-rose-500/30' 
                : 'border-slate-800 focus:border-indigo-500 focus:ring-indigo-500/20'
              }`}
          />
          {errors.body && (
            <p className="mt-1 text-xs text-rose-400 flex items-center gap-1">
              <span>●</span> {errors.body}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-medium py-3 rounded-xl transition-all shadow-md active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Creating Post...
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Create Post
            </>
          )}
        </button>
      </form>
    </div>
  );
}
