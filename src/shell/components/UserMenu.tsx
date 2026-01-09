import { useState, useRef, useEffect } from "react";
import { LogOut, User, Settings, ChevronUp } from "lucide-react";

export interface UserMenuProps {
  /** Current user information */
  user: {
    name: string;
    email?: string;
    avatarUrl?: string;
    role?: string;
  };
  /** Called when user clicks logout */
  onLogout?: () => void;
  /** Called when user clicks profile */
  onProfile?: () => void;
  /** Called when user clicks preferences */
  onPreferences?: () => void;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter((part) => part.length > 0)
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function UserMenu({
  user,
  onLogout,
  onProfile,
  onPreferences,
}: UserMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={menuRef} className="relative">
      {/* User button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-800 transition-colors"
      >
        {/* Avatar */}
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={user.name}
            className="w-8 h-8 rounded-full object-cover"
          />
        ) : (
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-medium">
            {getInitials(user.name)}
          </div>
        )}

        {/* Name and role */}
        <div className="flex-1 text-left min-w-0">
          <div className="text-sm font-medium text-white truncate">
            {user.name}
          </div>
          {user.role && (
            <div className="text-xs text-slate-400 truncate">{user.role}</div>
          )}
        </div>

        {/* Chevron */}
        <ChevronUp
          size={16}
          className={`text-slate-400 transition-transform ${
            isOpen ? "" : "rotate-180"
          }`}
        />
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute bottom-full left-0 right-0 mb-1 mx-2 bg-slate-800 rounded-lg shadow-lg overflow-hidden border border-slate-700">
          {/* User info header */}
          <div className="px-4 py-3 border-b border-slate-700">
            <div className="text-sm font-medium text-white">{user.name}</div>
            {user.email && (
              <div className="text-xs text-slate-400 truncate">
                {user.email}
              </div>
            )}
          </div>

          {/* Menu items */}
          <div className="py-1">
            <button
              type="button"
              onClick={() => {
                onProfile?.();
                setIsOpen(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
            >
              <User size={16} />
              Profile
            </button>

            <button
              type="button"
              onClick={() => {
                onPreferences?.();
                setIsOpen(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
            >
              <Settings size={16} />
              Preferences
            </button>

            <div className="border-t border-slate-700 my-1" />

            <button
              type="button"
              onClick={() => {
                onLogout?.();
                setIsOpen(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-400 hover:bg-slate-700 hover:text-red-300 transition-colors"
            >
              <LogOut size={16} />
              Log out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
