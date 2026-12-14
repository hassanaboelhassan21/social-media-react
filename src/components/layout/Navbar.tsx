import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { LogOut, Menu, X } from "lucide-react";
import { useAuth } from "../../context/useAuth";

const links = [
  { to: "/feed", label: "Feed" },
  { to: "/profile", label: "Profile" },
];

function linkClass({ isActive }: { isActive: boolean }) {
  return `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive
      ? "bg-blue-600/20 text-blue-400"
      : "text-gray-300 hover:bg-gray-800 hover:text-white"
  }`;
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const userName = user?.name ?? "User";

  function handleLogout() {
    logout();
    setIsOpen(false);
    navigate("/");
  }

  const avatar = user?.photo ? (
    <img
      src={user.photo}
      alt={userName}
      className="h-8 w-8 rounded-full object-cover"
    />
  ) : (
    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold uppercase text-white">
      {userName.charAt(0)}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-gray-800 bg-gray-900/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/feed" className="text-xl font-bold text-blue-500">
          Route App
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} className={linkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}

          <li className="ml-2">
            <Link
              to="/profile"
              className="flex items-center gap-2 rounded-full bg-gray-800 py-1 pl-1 pr-3 transition hover:bg-gray-700"
            >
              {avatar}
              <span className="max-w-32 truncate text-sm font-medium text-white">
                {userName}
              </span>
            </Link>
          </li>

          <li>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
            >
              <LogOut size={16} />
              Logout
            </button>
          </li>
        </ul>

        <button
          onClick={() => setIsOpen((open) => !open)}
          aria-label="Toggle menu"
          className="rounded-lg p-2 text-gray-300 hover:bg-gray-800 md:hidden"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isOpen && (
        <ul className="flex flex-col gap-1 border-t border-gray-800 px-4 py-3 md:hidden">
          <li>
            <Link
              to="/profile"
              onClick={() => setIsOpen(false)}
              className="mb-2 flex items-center gap-3 rounded-lg bg-gray-800 p-2"
            >
              {avatar}
              <span className="truncate text-sm font-medium text-white">
                {userName}
              </span>
            </Link>
          </li>

          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={linkClass}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </NavLink>
            </li>
          ))}

          <li>
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-400 hover:bg-red-500/10"
            >
              <LogOut size={16} />
              Logout
            </button>
          </li>
        </ul>
      )}
    </header>
  );
}
