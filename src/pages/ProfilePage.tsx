import { useMemo, useState } from "react";
import { useFeed } from "../context/FeedContext";

type ProfileTab = "posts" | "saved";

export function ProfilePage() {
  const { posts, user } = useFeed();
  const [tab, setTab] = useState<ProfileTab>("posts");

  const ownPosts = useMemo(() => posts.filter((post) => post.username === user.username), [posts, user.username]);
  const savedPosts = useMemo(() => posts.filter((post) => post.saved), [posts]);
  const gallery = tab === "posts" ? ownPosts : savedPosts;

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <img src={user.avatar} alt={user.username} className="h-24 w-24 rounded-full object-cover" />
          <div className="space-y-3">
            <h1 className="text-2xl font-semibold text-slate-900">@{user.username}</h1>
            <p className="text-sm text-slate-600">{user.bio}</p>
            <div className="flex gap-5 text-sm text-slate-700">
              <p>
                <span className="font-semibold text-slate-900">{ownPosts.length}</span> posts
              </p>
              <p>
                <span className="font-semibold text-slate-900">1.2k</span> followers
              </p>
              <p>
                <span className="font-semibold text-slate-900">365</span> following
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setTab("posts")}
          className={`rounded-xl px-4 py-2 text-sm font-medium ${
            tab === "posts" ? "bg-sky-500 text-white" : "bg-white text-slate-700"
          }`}
        >
          Posts
        </button>
        <button
          onClick={() => setTab("saved")}
          className={`rounded-xl px-4 py-2 text-sm font-medium ${
            tab === "saved" ? "bg-sky-500 text-white" : "bg-white text-slate-700"
          }`}
        >
          Saved
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {gallery.map((post) => (
          <article key={post.id} className="group relative aspect-square overflow-hidden rounded-xl bg-slate-100">
            <img src={post.image} alt={post.caption} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          </article>
        ))}

        {!gallery.length && <p className="col-span-full rounded-xl bg-white p-4 text-sm text-slate-500">No posts here yet.</p>}
      </div>
    </section>
  );
}
