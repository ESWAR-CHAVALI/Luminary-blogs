import React, { useState, useEffect } from 'react';
import { Send, Trash2, MessageSquare, AlertCircle } from 'lucide-react';
import { blogService } from '../../services/blogService';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export const CommentSection = ({ blogId }) => {
  const { user, isAdmin } = useAuth();
  const { showToast } = useToast();

  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const fetchComments = async () => {
    try {
      const res = await blogService.getComments(blogId);
      if (res.success) {
        setComments(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [blogId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      showToast('Please sign in to join the conversation', 'info');
      return;
    }
    if (!newComment.trim()) return;

    setSubmitting(true);
    try {
      const res = await blogService.addComment(blogId, newComment.trim());
      if (res.success) {
        setComments([res.data, ...comments]);
        setNewComment('');
        showToast('Comment posted successfully!', 'success');
      }
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (commentId) => {
    if (!confirm('Are you sure you want to delete this comment?')) return;
    try {
      const res = await blogService.deleteComment(commentId);
      if (res.success) {
        setComments(comments.filter(c => c.id !== commentId));
        showToast('Comment removed', 'success');
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  return (
    <section className="mt-12 pt-10 border-t border-slate-200 dark:border-slate-800">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
          <MessageSquare className="w-6 h-6 text-indigo-500" />
          <span>Discussion ({comments.length})</span>
        </h3>
      </div>

      {/* Post Comment Input */}
      {user ? (
        <form onSubmit={handleSubmit} className="mb-10">
          <div className="glass-panel rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-full object-cover"
              />
              <span className="text-sm font-semibold text-slate-900 dark:text-white">{user.name}</span>
            </div>

            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="What are your thoughts on this article?"
              rows={3}
              className="w-full bg-slate-100/50 dark:bg-slate-900/50 rounded-xl p-3 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 border border-slate-200 dark:border-slate-800"
            />

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting || !newComment.trim()}
                className="flex items-center gap-2 px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold text-sm transition-all shadow-md"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Posting...' : 'Post Comment'}</span>
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div className="mb-10 p-6 glass-panel rounded-2xl text-center space-y-3">
          <p className="text-slate-600 dark:text-slate-300 font-medium">Log in to leave a comment and join the community discussion.</p>
        </div>
      )}

      {/* Comment Feed */}
      {loading ? (
        <div className="space-y-4">
          <div className="h-20 bg-slate-800/40 animate-pulse rounded-2xl" />
          <div className="h-20 bg-slate-800/40 animate-pulse rounded-2xl" />
        </div>
      ) : comments.length === 0 ? (
        <div className="p-8 text-center glass-panel rounded-2xl text-slate-400">
          <p className="text-sm">No comments yet. Be the first to share your thoughts!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => {
            const canDelete = user && (user.id === comment.userId || isAdmin);
            const dateStr = new Date(comment.createdAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            });

            return (
              <div
                key={comment.id}
                className="glass-panel p-5 rounded-2xl flex items-start gap-4 transition-all hover:border-slate-300 dark:hover:border-slate-700"
              >
                <img
                  src={comment.userAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'}
                  alt={comment.userName}
                  className="w-10 h-10 rounded-full object-cover border border-slate-300 dark:border-slate-700 shrink-0"
                />

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">{comment.userName}</h4>
                      <p className="text-[11px] text-slate-400">{dateStr}</p>
                    </div>

                    {canDelete && (
                      <button
                        onClick={() => handleDelete(comment.id)}
                        className="p-1 text-slate-400 hover:text-rose-500 transition-colors"
                        title="Delete Comment"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <p className="text-sm text-slate-700 dark:text-slate-300 mt-2 leading-relaxed">
                    {comment.content}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
