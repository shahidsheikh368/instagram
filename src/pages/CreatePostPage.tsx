import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFeed } from "../context/FeedContext";

export function CreatePostPage() {
  const { createPost } = useFeed();
  const navigate = useNavigate();
  const [caption, setCaption] = useState("");
  const [imageData, setImageData] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const preview = useMemo(() => imageData || imageUrl, [imageData, imageUrl]);

  return (
    <section className="w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
      <h1 className="mb-4 text-xl font-semibold text-slate-900">Create Post</h1>

      <div className="space-y-4">
        <label className="block text-sm font-medium text-slate-700">Upload image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => setImageData(String(reader.result));
            reader.readAsDataURL(file);
          }}
          className="block w-full rounded-xl border border-slate-200 p-2 text-sm"
        />

        <label className="block text-sm font-medium text-slate-700">Or paste image URL</label>
        <input
          value={imageUrl}
          onChange={(event) => setImageUrl(event.target.value)}
          placeholder="https://..."
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-sky-200 transition focus:ring"
        />

        {preview && (
          <div className="overflow-hidden rounded-2xl bg-slate-100">
            <img src={preview} alt="Preview" className="max-h-[420px] w-full object-cover" />
          </div>
        )}

        <textarea
          value={caption}
          onChange={(event) => setCaption(event.target.value)}
          placeholder="Write a caption..."
          rows={4}
          className="w-full resize-none rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-sky-200 transition focus:ring"
        />

        <button
          onClick={() => {
            createPost({ image: preview, caption });
            navigate("/");
          }}
          className="rounded-xl bg-sky-500 px-5 py-2 text-sm font-medium text-white hover:bg-sky-600"
        >
          Post
        </button>
      </div>
    </section>
  );
}
