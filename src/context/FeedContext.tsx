import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { currentUser, initialPosts } from "../data/dummyData";
import type { Post } from "../types/post";

type FeedContextValue = {
  posts: Post[];
  user: typeof currentUser;
  toggleLike: (postId: string) => void;
  toggleSave: (postId: string) => void;
  addComment: (postId: string, text: string) => void;
  deleteComment: (postId: string, commentId: string) => void;
  createPost: (payload: { image: string; caption: string }) => void;
};

const STORAGE_KEY = "insta-lite-posts";
const FeedContext = createContext<FeedContextValue | null>(null);

function loadPosts(): Post[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return initialPosts;
  }

  try {
    return JSON.parse(raw) as Post[];
  } catch {
    return initialPosts;
  }
}

export function FeedProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(loadPosts);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }, [posts]);

  const value = useMemo<FeedContextValue>(
    () => ({
      posts,
      user: currentUser,
      toggleLike: (postId) => {
        setPosts((prev) =>
          prev.map((post) => {
            if (post.id !== postId) return post;
            const liked = !post.liked;
            return { ...post, liked, likes: liked ? post.likes + 1 : Math.max(0, post.likes - 1) };
          }),
        );
      },
      toggleSave: (postId) => {
        setPosts((prev) => prev.map((post) => (post.id === postId ? { ...post, saved: !post.saved } : post)));
      },
      addComment: (postId, text) => {
        const trimmed = text.trim();
        if (!trimmed) return;

        setPosts((prev) =>
          prev.map((post) => {
            if (post.id !== postId) return post;
            return {
              ...post,
              comments: [
                ...post.comments,
                {
                  id: `${post.id}-${Date.now()}`,
                  username: currentUser.username,
                  text: trimmed,
                  own: true,
                },
              ],
            };
          }),
        );
      },
      deleteComment: (postId, commentId) => {
        setPosts((prev) =>
          prev.map((post) => {
            if (post.id !== postId) return post;
            return {
              ...post,
              comments: post.comments.filter((comment) => !(comment.id === commentId && comment.own)),
            };
          }),
        );
      },
      createPost: ({ image, caption }) => {
        if (!image.trim()) return;
        const nextPost: Post = {
          id: `p-${Date.now()}`,
          username: currentUser.username,
          userAvatar: currentUser.avatar,
          image,
          caption: caption.trim() || "New moment",
          likes: 0,
          liked: false,
          saved: false,
          comments: [],
          createdAt: "now",
          own: true,
        };

        setPosts((prev) => [nextPost, ...prev]);
      },
    }),
    [posts],
  );

  return <FeedContext.Provider value={value}>{children}</FeedContext.Provider>;
}

export function useFeed() {
  const context = useContext(FeedContext);
  if (!context) {
    throw new Error("useFeed must be used inside FeedProvider");
  }
  return context;
}
