import { useState } from "react";
import {
  LayoutDashboard,
  FolderOpen,
  Users,
  Building2,
  Bell,
  Settings,
  HelpCircle,
  ChevronDown,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  /** Display label for the nav item */
  label: string;
  /** Navigation target */
  href: string;
  /** Icon name from lucide-react */
  icon?: string;
  /** Whether this item is currently active */
  isActive?: boolean;
  /** Child navigation items (for expandable sections) */
  children?: NavItem[];
}

interface MainNavProps {
  /** Navigation items to display */
  items: NavItem[];
  /** Called when a navigation item is clicked */
  onNavigate?: (href: string) => void;
  /** Notification count (shown on notifications item) */
  notificationCount?: number;
}

// Icon mapping for string-based icon names
const iconMap: Record<string, LucideIcon> = {
  dashboard: LayoutDashboard,
  "folder-open": FolderOpen,
  cases: FolderOpen,
  users: Users,
  workforce: Users,
  building: Building2,
  accounts: Building2,
  bell: Bell,
  notifications: Bell,
  settings: Settings,
  help: HelpCircle,
};

function getIcon(iconName?: string): LucideIcon | null {
  if (!iconName) return null;
  return iconMap[iconName.toLowerCase()] || null;
}

export function MainNav({
  items,
  onNavigate,
  notificationCount = 0,
}: MainNavProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleExpanded = (href: string) => {
    setExpandedItems((prev) => {
      const next = new Set(prev);
      if (next.has(href)) {
        next.delete(href);
      } else {
        next.add(href);
      }
      return next;
    });
  };

  const handleItemClick = (item: NavItem) => {
    if (item.children && item.children.length > 0) {
      toggleExpanded(item.href);
    } else {
      onNavigate?.(item.href);
    }
  };

  return (
    <ul className="space-y-1">
      {items.map((item) => {
        const Icon = getIcon(item.icon);
        const hasChildren = item.children && item.children.length > 0;
        const isExpanded = expandedItems.has(item.href);
        const isNotifications = item.href === "/notifications";

        return (
          <li key={item.href}>
            <button
              type="button"
              onClick={() => handleItemClick(item)}
              className={`
                w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left text-sm font-medium
                transition-colors
                ${
                  item.isActive
                    ? "bg-slate-800 text-white border-l-2 border-blue-500 -ml-0.5 pl-[calc(0.75rem+2px)]"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }
              `}
            >
              {Icon && <Icon size={18} className="shrink-0" />}
              <span className="flex-1 truncate">{item.label}</span>

              {/* Notification badge */}
              {isNotifications && notificationCount > 0 && (
                <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-semibold bg-red-500 text-white rounded-full">
                  {notificationCount > 99 ? "99+" : notificationCount}
                </span>
              )}

              {/* Expand/collapse chevron */}
              {hasChildren && (
                <span className="text-slate-400">
                  {isExpanded ? (
                    <ChevronDown size={16} />
                  ) : (
                    <ChevronRight size={16} />
                  )}
                </span>
              )}
            </button>

            {/* Child items */}
            {hasChildren && isExpanded && (
              <ul className="mt-1 ml-6 space-y-1">
                {item.children?.map((child) => (
                  <li key={child.href}>
                    <button
                      type="button"
                      onClick={() => onNavigate?.(child.href)}
                      className={`
                        w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-left text-sm
                        transition-colors
                        ${
                          child.isActive
                            ? "bg-slate-800 text-white"
                            : "text-slate-400 hover:bg-slate-800 hover:text-white"
                        }
                      `}
                    >
                      {child.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}
