import type { Post } from "../types/post";

export const currentUser = {
  username: "you",
  name: "Your Name",
  bio: "Designing moments and sharing stories.",
  avatar:
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80",
};

export const initialPosts: Post[] = [
  {
    id: "p1",
    username: "emma.design",
    userAvatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
    caption: "City lights and weekend vibes.",
    likes: 128,
    liked: false,
    saved: false,
    comments: [
      { id: "c1", username: "john.cam", text: "Great shot!", own: false },
      { id: "c2", username: "you", text: "Love this vibe", own: true },
    ],
    createdAt: "2h",
    own: false,
  },
  {
    id: "p2",
    username: "mike.travel",
    userAvatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    image:
      "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=1200&q=80",
    caption: "Morning coffee with ocean view.",
    likes: 93,
    liked: true,
    saved: true,
    comments: [
      { id: "c3", username: "you", text: "Need this right now", own: true },
    ],
    createdAt: "4h",
    own: false,
  },
  {
    id: "p3",
    username: "you",
    userAvatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80",
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80",
    caption: "Chasing sunrise colors.",
    likes: 54,
    liked: false,
    saved: false,
    comments: [],
    createdAt: "1d",
    own: true,
  },
];

export const notifications = [
  { id: "n1", text: "emma.design liked your post.", time: "20m" },
  { id: "n2", text: "mike.travel commented: Stunning!", time: "1h" },
  { id: "n3", text: "john.cam started following you.", time: "4h" },
];

export const chats = [
  { id: "u1", name: "Emma", lastMessage: "Let us shoot tomorrow", active: true },
  { id: "u2", name: "Mike", lastMessage: "Sent you the edits", active: false },
  { id: "u3", name: "John", lastMessage: "Awesome reel", active: false },
];
