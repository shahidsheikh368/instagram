import { NavLink } from "react-router-dom";
import { FiHeart, FiHome, FiMessageCircle, FiPlusSquare, FiSearch } from "react-icons/fi";
import { useFeed } from "../context/FeedContext";

const navItems = [
  { to: "/", icon: FiHome, label: "Home" },
  { to: "/notifications", icon: FiHeart, label: "Notifications" },
  { to: "/create", icon: FiPlusSquare, label: "Create" },
  { to: "/messages", icon: FiMessageCircle, label: "Messages" },
  { to: "/profile", icon: FiSearch, label: "Profile" },
];

export function MobileNav() {
  const { user } = useFeed();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-2 py-2 backdrop-blur md:hidden">
      <ul className="mx-auto flex w-full max-w-md items-center justify-around">
        {navItems.map(({ to, icon: Icon, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                `rounded-full p-2 transition ${isActive ? "bg-sky-100 text-sky-600" : "text-slate-600"}`
              }
              aria-label={label}
            >
              {to === "/profile" ? (
                <img src={user.avatar} alt={user.username} className="h-6 w-6 rounded-full object-cover" />
              ) : (
                <Icon className="text-xl" />
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
