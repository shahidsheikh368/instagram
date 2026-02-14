import { useState } from "react";
import { FiHeart, FiMessageCircle, FiSend, FiBookmark } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import type { Post } from "../types/post";
import { useFeed } from "../context/FeedContext";

type PostCardProps = {
  post: Post;
};

export function PostCard({ post }: PostCardProps) {
  const { toggleLike, toggleSave, addComment, deleteComment } = useFeed();
  const [comment, setComment] = useState("");

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
      <div className="flex items-center gap-3 px-4 py-3">
        <img src={post.userAvatar} alt={post.username} className="h-9 w-9 rounded-full object-cover" />
        <div>
          <p className="text-sm font-semibold text-slate-900">{post.username}</p>
          <p className="text-xs text-slate-400">{post.createdAt}</p>
        </div>
      </div>

      <div className="aspect-square w-full overflow-hidden bg-slate-100">
        <img src={post.image} alt={post.caption} className="h-full w-full object-cover transition duration-500 hover:scale-105" />
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => toggleLike(post.id)} aria-label="Like" className="text-xl transition hover:scale-110">
              {post.liked ? <FaHeart className="text-rose-500" /> : <FiHeart className="text-slate-700" />}
            </button>
            <button aria-label="Comment" className="text-xl text-slate-700 transition hover:scale-110">
              <FiMessageCircle />
            </button>
            <button aria-label="Share" className="text-xl text-slate-700 transition hover:scale-110">
              <FiSend />
            </button>
          </div>

          <button onClick={() => toggleSave(post.id)} aria-label="Save" className="text-xl text-slate-700 transition hover:scale-110">
            <FiBookmark className={post.saved ? "fill-slate-800" : ""} />
          </button>
        </div>

        <p className="text-sm font-semibold text-slate-800">{post.likes.toLocaleString()} likes</p>
        <p className="text-sm text-slate-700">
          <span className="mr-2 font-semibold">{post.username}</span>
          {post.caption}
        </p>

        <div className="space-y-2">
          {post.comments.map((item) => (
            <div key={item.id} className="flex items-start justify-between gap-3 text-sm">
              <p className="text-slate-700">
                <span className="mr-2 font-semibold">{item.username}</span>
                {item.text}
              </p>
              {item.own && (
                <button
                  onClick={() => deleteComment(post.id, item.id)}
                  className="text-xs text-rose-500 hover:text-rose-600"
                >
                  Delete
                </button>
              )}
            </div>
          ))}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            addComment(post.id, comment);
            setComment("");
          }}
          className="flex gap-2"
        >
          <input
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder="Add a comment..."
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-sky-200 transition focus:ring"
          />
          <button type="submit" className="rounded-xl bg-sky-500 px-4 py-2 text-sm font-medium text-white hover:bg-sky-600">
            Post
          </button>
        </form>
      </div>
    </article>
  );
}
