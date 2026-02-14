import { chats } from "../data/dummyData";

export function MessagesPage() {
  return (
    <section className="grid min-h-[75vh] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card md:grid-cols-3">
      <aside className="border-r border-slate-200 bg-slate-50 md:col-span-1">
        <h2 className="border-b border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700">Messages</h2>
        <ul className="space-y-1 p-2">
          {chats.map((chat) => (
            <li key={chat.id} className={`rounded-xl p-3 ${chat.active ? "bg-sky-100" : "hover:bg-slate-100"}`}>
              <p className="text-sm font-medium text-slate-900">{chat.name}</p>
              <p className="truncate text-xs text-slate-500">{chat.lastMessage}</p>
            </li>
          ))}
        </ul>
      </aside>

      <div className="flex flex-col md:col-span-2">
        <div className="border-b border-slate-200 px-5 py-3 text-sm font-semibold text-slate-800">Emma</div>
        <div className="flex flex-1 flex-col gap-3 bg-gradient-to-b from-white to-sky-50 p-5">
          <div className="w-fit max-w-full break-words rounded-2xl rounded-bl-sm bg-white px-4 py-2 text-sm text-slate-700 shadow">Hey, are you free tomorrow?</div>
          <div className="ml-auto w-fit max-w-full break-words rounded-2xl rounded-br-sm bg-sky-500 px-4 py-2 text-sm text-white shadow">Yes, let us meet at 10 AM.</div>
          <div className="w-fit max-w-full break-words rounded-2xl rounded-bl-sm bg-white px-4 py-2 text-sm text-slate-700 shadow">Perfect. I will bring the camera.</div>
        </div>
        <div className="border-t border-slate-200 p-3">
          <input
            placeholder="Type a message..."
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-sky-200 transition focus:ring"
          />
        </div>
      </div>
    </section>
  );
}
