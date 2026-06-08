import React from 'react';
import { usePosts } from './hooks/usePosts';
import PostForm from './components/PostForm';
import PostList from './components/PostList';
import Toast from './components/Toast';

export default function App() {
  const {
    posts,
    loading,
    error,
    toasts,
    removeToast,
    fetchPosts,
    createPost,
    deletePost
  } = usePosts();

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col">
      {/* Header section */}
      <header className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-900 pb-8 gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <svg className="w-5.5 h-5.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5a2.5 2.5 0 00-2.5-2.5H15" />
              </svg>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Post<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Desk</span>
            </h1>
          </div>
          <p className="text-slate-500 text-sm mt-1">
            Minimalistic post management console powered by DRF and React.
          </p>
        </div>

        {/* Sync/Status bar */}
        <div className="flex items-center gap-3 mt-2 sm:mt-0">
          <button
            onClick={fetchPosts}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white hover:border-slate-700 active:scale-95 transition-all disabled:opacity-50 disabled:active:scale-100"
            title="Refresh database feed"
          >
            <svg
              className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.25 15M20 20v-5h-5.581" />
            </svg>
            Sync
          </button>
          
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Online
          </span>
        </div>
      </header>

      {/* Main dashboard content */}
      <main className="flex-grow">
        {error ? (
          /* Error feedback panel when API is unavailable */
          <div className="bg-rose-500/5 border border-rose-500/15 rounded-2xl p-8 text-center max-w-xl mx-auto my-12 backdrop-blur-md">
            <div className="w-12 h-12 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center mx-auto mb-4 border border-rose-500/20">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Connection Failure</h3>
            <p className="text-slate-400 text-sm mb-6 max-w-sm mx-auto leading-relaxed">
              {error}
            </p>
            <button
              onClick={fetchPosts}
              className="inline-flex items-center justify-center gap-2 bg-slate-900 border border-slate-800 text-slate-200 hover:text-white hover:border-slate-700 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95"
            >
              Retry Connection
            </button>
          </div>
        ) : (
          /* Responsive Layout: Form on left/top, list on right/bottom */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <section className="lg:col-span-4 lg:sticky lg:top-8">
              <PostForm onCreatePost={createPost} />
            </section>
            
            <section className="lg:col-span-8">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <span>Feed</span>
                  <span className="px-2 py-0.5 text-xs font-mono bg-slate-900 border border-slate-800 rounded-full text-slate-400">
                    {posts.length}
                  </span>
                </h2>
              </div>

              {loading ? (
                /* Sleek shimmer skeleton loading indicator */
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[1, 2, 3, 4].map((n) => (
                    <div key={n} className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 space-y-4 animate-pulse">
                      <div className="h-4 bg-slate-800 rounded w-3/4"></div>
                      <div className="space-y-2">
                        <div className="h-3 bg-slate-850 rounded w-full"></div>
                        <div className="h-3 bg-slate-850 rounded w-5/6"></div>
                      </div>
                      <div className="flex justify-between items-center pt-2">
                        <div className="h-3 bg-slate-850 rounded w-12"></div>
                        <div className="h-6 bg-slate-850 rounded w-16"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <PostList posts={posts} onDeletePost={deletePost} />
              )}
            </section>
          </div>
        )}
      </main>

      {/* Footer bar */}
      <footer className="mt-16 border-t border-slate-900 pt-6 text-center">
        <p className="text-xs text-slate-600">
          PostDesk App • Dev mode active
        </p>
      </footer>

      {/* Portal-like Toast floating container */}
      <Toast toasts={toasts} onClose={removeToast} />
    </div>
  );
}
