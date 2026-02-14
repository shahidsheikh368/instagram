import { NavLink } from "react-router-dom";
import {
  FiHeart,
  FiHome,
  FiMessageCircle,
  FiPlusSquare,
  FiSearch,
  FiInstagram,
} from "react-icons/fi";
import { useFeed } from "../context/FeedContext";

const links = [
  { to: "/", icon: FiHome, label: "Home" },
  { to: "/notifications", icon: FiHeart, label: "Notifications" },
  { to: "/create", icon: FiPlusSquare, label: "Create" },
  { to: "/messages", icon: FiMessageCircle, label: "Messages" },
];

export function Navbar() {
  const { user } = useFeed();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-md items-center justify-between px-4">
        <NavLink to="/" className="flex items-center gap-2 text-slate-900">
          <FiInstagram className="text-2xl" />
          <span className="text-lg font-semibold">Insta Lite</span>
        </NavLink>

        <nav className="hidden items-center gap-2 md:flex">
          <button className="rounded-full bg-slate-100 p-2 text-slate-500 transition hover:bg-slate-200" aria-label="Search">
            <FiSearch className="text-lg" />
          </button>

          {links.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `rounded-full p-2 transition ${isActive ? "bg-sky-100 text-sky-600" : "text-slate-600 hover:bg-slate-100"}`
              }
              aria-label={label}
            >
              <Icon className="text-xl" />
            </NavLink>
          ))}

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `rounded-full p-1 transition ${isActive ? "ring-2 ring-sky-500" : "hover:ring-2 hover:ring-slate-300"}`
            }
            aria-label="Profile"
          >
            <img src={user.avatar} alt={user.username} className="h-8 w-8 rounded-full object-cover" />
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
