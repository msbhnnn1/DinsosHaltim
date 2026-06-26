import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  ImageIcon, 
  Send, 
  Plus, 
  Trash2, 
  Users, 
  Sparkles, 
  CornerDownRight, 
  Clock 
} from 'lucide-react';

export const SocialInteractionView: React.FC = () => {
  const { socialPosts, toggleLikePost, addComment, createPost, currentUser, settings } = useApp();
  
  const [captionsInput, setCaptionsInput] = useState('');
  const [imageUrls, setImageUrls] = useState<string[]>(['']);
  
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [replyInputs, setReplyInputs] = useState<Record<string, string>>({});
  const [activeReplyId, setActiveReplyId] = useState<string | null>(null);

  const [showLikedByModal, setShowLikedByModal] = useState<string[] | null>(null);

  const isEn = settings.language === 'en';
  const identifier = currentUser?.desaName || currentUser?.username || '';

  const handleAddImageUrl = () => {
    if (imageUrls.length >= 4) {
      alert('Maksimal 4 foto per postingan.');
      return;
    }
    setImageUrls([...imageUrls, '']);
  };

  const handleImageUrlChange = (idx: number, val: string) => {
    const next = [...imageUrls];
    next[idx] = val;
    setImageUrls(next);
  };

  const handleRemoveImageUrl = (idx: number) => {
    setImageUrls(imageUrls.filter((_, i) => i !== idx));
  };

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!captionsInput.trim()) return;
    const validImages = imageUrls.filter(url => url.trim() !== '');
    createPost(captionsInput, validImages);
    setCaptionsInput('');
    setImageUrls(['']);
    alert(isEn ? 'Social update posted successfully!' : 'Unggahan interaksi sosial berhasil diterbitkan!');
  };

  const handleCommentSubmit = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    const text = commentInputs[postId];
    if (!text || !text.trim()) return;
    addComment(postId, text.trim());
    setCommentInputs({ ...commentInputs, [postId]: '' });
  };

  const handleReplySubmit = (postId: string, commentId: string, e: React.FormEvent) => {
    e.preventDefault();
    const text = replyInputs[commentId];
    if (!text || !text.trim()) return;
    addComment(postId, text.trim(), commentId);
    setReplyInputs({ ...replyInputs, [commentId]: '' });
    setActiveReplyId(null);
  };

  return (
    <div className="p-6 flex-1 overflow-y-auto space-y-6 bg-[#f1f5f9] max-w-4xl mx-auto w-full">
      {/* Create New Post Card */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-4">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
          <img
            src={currentUser?.avatar}
            alt="Avatar"
            className="w-10 h-10 rounded-full object-cover border border-slate-200"
          />
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              {currentUser?.desaName ? `${currentUser.name} (${currentUser.desaName})` : `${currentUser?.name} (Dinsos Haltim)`}
            </h3>
            <p className="text-[10px] text-slate-400">
              {isEn ? 'Share welfare progress, field documentation, or village updates' : 'Bagikan giat lapangan, dokumentasi bansos, atau info desa'}
            </p>
          </div>
        </div>

        <form onSubmit={handlePostSubmit} className="space-y-4">
          <textarea
            required
            rows={3}
            value={captionsInput}
            onChange={(e) => setCaptionsInput(e.target.value)}
            placeholder={isEn ? "What's happening in your village today? Add detailed captions..." : "Ketik keterangan foto atau kabar kegiatan penyaluran bantuan di desa Anda hari ini..."}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-800 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-600 outline-none resize-y"
          />

          {/* Multiple Image URL inputs */}
          <div className="space-y-2 bg-slate-50/80 p-3.5 rounded-xl border border-slate-200">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-slate-700 flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4 text-blue-600" />
                <span>Upload Foto Dokumentasi (&gt; 1 Foto)</span>
              </span>
              <button
                type="button"
                onClick={handleAddImageUrl}
                className="text-[11px] font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer bg-white px-2.5 py-1 rounded border border-blue-200"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Foto URL</span>
              </button>
            </div>

            <div className="space-y-2 pt-1">
              {imageUrls.map((url, idx) => (
                <div key={idx} className="flex gap-2 items-center">
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => handleImageUrlChange(idx, e.target.value)}
                    placeholder={`Link URL Foto #${idx + 1} (https://...)`}
                    className="flex-1 bg-white border border-slate-300 rounded-lg py-2 px-3 text-[11px] outline-none focus:border-blue-500"
                  />
                  {imageUrls.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveImageUrl(idx)}
                      className="p-2 text-slate-400 hover:text-red-500 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-xl shadow-md flex items-center gap-2 text-xs uppercase tracking-wider transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isEn ? 'Publish Post' : 'Terbitkan Unggahan'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Feed of Social Posts */}
      <div className="space-y-6">
        {socialPosts.map((post) => {
          const isLikedByMe = post.likedBy.includes(identifier);

          return (
            <div key={post.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden space-y-4">
              {/* Post Header */}
              <div className="p-5 pb-0 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={post.authorAvatar} alt="Avatar" className="w-10 h-10 rounded-full object-cover border border-slate-200 bg-slate-100" />
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-bold text-slate-800">{post.authorName}</h4>
                      <span className={`text-[9px] px-2 py-0.2 rounded-full font-bold uppercase tracking-wider ${post.authorRole === 'dinsos' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'}`}>
                        {post.authorRole === 'dinsos' ? 'Dinas Sosial' : 'Pemdes'}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3" />
                      <span>{post.timestamp}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Captions */}
              <div className="px-5 text-xs text-slate-700 leading-relaxed whitespace-pre-line">
                {post.captions}
              </div>

              {/* Images Grid */}
              {post.images.length > 0 && (
                <div className={`grid gap-1 px-5 ${post.images.length === 1 ? 'grid-cols-1' : post.images.length === 2 ? 'grid-cols-2' : 'grid-cols-2'}`}>
                  {post.images.map((imgUrl, idx) => (
                    <a key={idx} href={imgUrl} target="_blank" rel="noreferrer" className="block max-h-96 overflow-hidden rounded-lg bg-slate-900 border border-slate-200">
                      <img src={imgUrl} alt={`Attachment ${idx}`} className="w-full h-full object-cover hover:scale-102 transition-transform duration-300 max-h-80" />
                    </a>
                  ))}
                </div>
              )}

              {/* Likes & Comments Counter bar */}
              <div className="px-5 py-2.5 bg-slate-50 border-y border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleLikePost(post.id)}
                    className={`flex items-center gap-1.5 py-1 px-2.5 rounded-lg transition-colors cursor-pointer ${isLikedByMe ? 'bg-red-50 text-red-600 font-bold' : 'hover:bg-slate-200 text-slate-600'}`}
                  >
                    <Heart className={`w-4 h-4 ${isLikedByMe ? 'fill-red-600 text-red-600' : ''}`} />
                    <span>{post.likesCount} {isEn ? 'Likes' : 'Suka'}</span>
                  </button>

                  {post.likedBy.length > 0 && (
                    <span
                      onClick={() => setShowLikedByModal(post.likedBy)}
                      className="text-[10px] text-blue-600 hover:underline cursor-pointer hidden sm:inline"
                    >
                      (Disukai oleh: {post.likedBy.slice(0, 2).join(', ')}{post.likedBy.length > 2 ? ` +${post.likedBy.length - 2} desa lainnya` : ''})
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1 text-slate-500">
                  <MessageCircle className="w-4 h-4" />
                  <span>{post.comments.length} Komentar</span>
                </div>
              </div>

              {/* Comments Section */}
              <div className="p-5 pt-3 space-y-4 bg-slate-50/50">
                {post.comments.map((comment) => (
                  <div key={comment.id} className="space-y-2 text-xs">
                    <div className="flex gap-2.5 items-start">
                      <img src={comment.authorAvatar} alt="" className="w-7 h-7 rounded-full object-cover border border-slate-200 mt-0.5" />
                      <div className="flex-1 bg-white p-3 rounded-xl border border-slate-200/80 shadow-2xs space-y-1">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-slate-800">{comment.authorName}</span>
                          <span className="text-[9px] text-slate-400">{comment.timestamp}</span>
                        </div>
                        <p className="text-slate-700">{comment.content}</p>
                        
                        <div className="pt-1">
                          <button
                            onClick={() => setActiveReplyId(activeReplyId === comment.id ? null : comment.id)}
                            className="text-[10px] font-bold text-blue-600 hover:underline cursor-pointer inline-flex items-center gap-1"
                          >
                            <CornerDownRight className="w-3 h-3" />
                            <span>Balas</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Replies */}
                    {comment.replies && comment.replies.length > 0 && (
                      <div className="pl-9 space-y-2 pt-1">
                        {comment.replies.map(rep => (
                          <div key={rep.id} className="flex gap-2 items-start">
                            <img src={rep.authorAvatar} alt="" className="w-6 h-6 rounded-full object-cover border border-slate-200 mt-0.5" />
                            <div className="flex-1 bg-blue-50/40 p-2.5 rounded-lg border border-blue-100 space-y-0.5">
                              <div className="flex justify-between items-center">
                                <span className="font-bold text-slate-800 text-[11px]">{rep.authorName}</span>
                                <span className="text-[8px] text-slate-400">{rep.timestamp}</span>
                              </div>
                              <p className="text-slate-700 text-[11px]">{rep.content}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Reply Input */}
                    {activeReplyId === comment.id && (
                      <form onSubmit={(e) => handleReplySubmit(post.id, comment.id, e)} className="pl-9 flex gap-2 pt-1">
                        <input
                          type="text"
                          required
                          value={replyInputs[comment.id] || ''}
                          onChange={(e) => setReplyInputs({ ...replyInputs, [comment.id]: e.target.value })}
                          placeholder={`Balas komentar ${comment.authorName}...`}
                          className="flex-1 bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs outline-none focus:ring-1 focus:ring-blue-600"
                        />
                        <button type="submit" className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer">Kirim</button>
                      </form>
                    )}
                  </div>
                ))}

                {/* Add Comment Input */}
                <form onSubmit={(e) => handleCommentSubmit(post.id, e)} className="flex gap-2 pt-2 border-t border-slate-200/60">
                  <input
                    type="text"
                    required
                    value={commentInputs[post.id] || ''}
                    onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                    placeholder={isEn ? 'Write a comment...' : 'Tulis komentar sebagai ' + (currentUser?.desaName || currentUser?.name) + '...'}
                    className="flex-1 bg-white border border-slate-300 rounded-xl px-4 py-2 text-xs outline-none focus:ring-2 focus:ring-blue-600 shadow-2xs"
                  />
                  <button
                    type="submit"
                    className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer inline-flex items-center gap-1"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Kirim</span>
                  </button>
                </form>
              </div>
            </div>
          );
        })}
      </div>

      {/* LIKED BY DESA LIST MODAL */}
      {showLikedByModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-slate-200 animate-scaleUp">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-3">
              <h4 className="text-xs font-bold uppercase text-slate-800 flex items-center gap-1.5">
                <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                <span>Disukai Oleh Desa / Operator:</span>
              </h4>
              <button onClick={() => setShowLikedByModal(null)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
            </div>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {showLikedByModal.map((item, i) => (
                <div key={i} className="flex items-center gap-2 p-2 rounded bg-slate-50 text-xs font-bold text-slate-700">
                  <span className="w-2 h-2 rounded-full bg-blue-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
