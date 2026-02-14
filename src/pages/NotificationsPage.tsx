import { FiHeart, FiMessageCircle } from "react-icons/fi";
import { notifications } from "../data/dummyData";

export function NotificationsPage() {
  return (
    <section className="w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
      <h1 className="mb-4 text-xl font-semibold text-slate-900">Notifications</h1>
      <ul className="space-y-3">
        {notifications.map((notification) => (
          <li key={notification.id} className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
            <div className="flex items-center gap-3 text-sm text-slate-700">
              {notification.text.includes("liked") ? <FiHeart className="text-rose-500" /> : <FiMessageCircle className="text-sky-500" />}
              <span>{notification.text}</span>
            </div>
            <span className="text-xs text-slate-400">{notification.time}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
