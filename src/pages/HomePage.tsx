import { PostCard } from "../components/PostCard";
import { useFeed } from "../context/FeedContext";

export function HomePage() {
  const { posts } = useFeed();

  return (
    <section className="flex w-full flex-col gap-4 sm:gap-6">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </section>
  );
}
