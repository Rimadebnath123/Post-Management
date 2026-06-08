import React, { useState } from 'react';

export default function PostCard({ post, onDelete }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteClick = async () => {
    setIsDeleting(true);
    await onDelete(post.id);
    // Since the post list will update and unmount this card,
    // we only catch error/failure edge cases here to reset the button state.
    setIsDeleting(false);
  };

  return (
    <article className="relative bg-slate-900/40 hover:bg-slate-900/60 border border-slate-800/80 hover:border-slate-700/80 rounded-2xl p-6 transition-all duration-300 shadow-md hover:shadow-xl group flex flex-col justify-between overflow-hidden">
      {/* Decorative vertical top/left accent bar */}
      <div className="absolute top-0 left-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 to-purple-600 opacity-70 group-hover:opacity-100 transition-opacity" />

      <div>
        <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 leading-snug group-hover:text-indigo-300 transition-colors">
          {post.title}
        </h3>
        
        <p className="text-slate-400 text-sm leading-relaxed mb-6 whitespace-pre-wrap">
          {post.body}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-slate-800/60 pt-4 mt-auto">
        <span className="text-xs text-slate-500 font-mono">
          ID: #{post.id}
        </span>
        
        <button
          onClick={handleDeleteClick}
          disabled={isDeleting}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-800 hover:border-rose-500/30 text-xs font-semibold text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 active:scale-95 transition-all disabled:opacity-50 disabled:pointer-events-none"
        >
          {isDeleting ? (
            <>
              {/* Spinner icon */}
              <svg className="animate-spin h-3.5 w-3.5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Deleting
            </>
          ) : (
            <>
              {/* Trash icon */}
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Delete
            </>
          )}
        </button>
      </div>
    </article>
  );
}
