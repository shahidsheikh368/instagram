export type PostComment = {
  id: string;
  username: string;
  text: string;
  own: boolean;
};

export type Post = {
  id: string;
  username: string;
  userAvatar: string;
  image: string;
  caption: string;
  likes: number;
  liked: boolean;
  saved: boolean;
  comments: PostComment[];
  createdAt: string;
  own: boolean;
};
