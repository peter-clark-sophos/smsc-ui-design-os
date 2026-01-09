import { useState } from "react";
import { Menu, X } from "lucide-react";
import { MainNav, type NavItem } from "./MainNav";
import { UserMenu, type UserMenuProps } from "./UserMenu";
import { ThemeToggle } from "./ThemeToggle";
import { SophosLogo } from "./SophosLogo";

export interface AppShellProps {
  /** The main content to render in the content area */
  children: React.ReactNode;
  /** Navigation items for the sidebar */
  navigationItems: NavItem[];
  /** Utility navigation items (Settings, Help, etc.) */
  utilityItems?: NavItem[];
  /** Current user information */
  user?: UserMenuProps["user"];
  /** Notification count to display */
  notificationCount?: number;
  /** Called when a navigation item is clicked */
  onNavigate?: (href: string) => void;
  /** Called when user clicks logout */
  onLogout?: () => void;
  /** Called when Claim Case button is clicked */
  onClaimCase?: () => void;
  /** Called when notifications icon is clicked */
  onNotificationsClick?: () => void;
}

export function AppShell({
  children,
  navigationItems,
  utilityItems = [],
  user,
  notificationCount = 0,
  onNavigate,
  onLogout,
  onClaimCase,
  onNotificationsClick,
}: AppShellProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen bg-white dark:bg-slate-950">
      {/* Mobile menu button */}
      <button
        type="button"
        className="fixed top-4 left-4 z-50 p-2 rounded-lg bg-slate-800 text-white lg:hidden"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
      >
        {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white
          transform transition-transform duration-200 ease-in-out
          lg:relative lg:translate-x-0
          ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-2 px-4 py-4 border-b border-slate-800">
            <SophosLogo size={32} className="shrink-0" />
            <span className="font-semibold text-lg tracking-tight">SOPHOS</span>
          </div>

          {/* Claim Case Button */}
          <div className="px-3 py-4">
            <button
              type="button"
              onClick={onClaimCase}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
              Claim Case
            </button>
          </div>

          {/* Main Navigation */}
          <nav className="flex-1 overflow-y-auto px-3">
            <MainNav
              items={navigationItems}
              onNavigate={(href) => {
                onNavigate?.(href);
                setIsMobileMenuOpen(false);
              }}
            />
          </nav>

          {/* Utility Navigation */}
          <div className="px-3 py-2 border-t border-slate-800">
            <MainNav
              items={utilityItems}
              onNavigate={(href) => {
                if (href === "/notifications") {
                  onNotificationsClick?.();
                } else {
                  onNavigate?.(href);
                }
                setIsMobileMenuOpen(false);
              }}
              notificationCount={notificationCount}
            />
            {/* Theme Toggle */}
            <div className="mt-1">
              <ThemeToggle />
            </div>
          </div>

          {/* User Menu */}
          {user && (
            <div className="border-t border-slate-800">
              <UserMenu user={user} onLogout={onLogout} />
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto lg:ml-0">
        <div className="min-h-full">{children}</div>
      </main>
    </div>
  );
}
