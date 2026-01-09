# Application Shell Specification

## Overview

The SMSC shell provides a dark sidebar navigation pattern optimized for long analyst shifts. It features the Sophos branding, quick access to the "Claim Case" action, main section navigation, utility items, and a user menu — all within a professional, data-focused aesthetic.

## Navigation Structure

### Primary Action

- **Claim Case** — Prominent blue button for the most common analyst action

### Main Navigation

- **Dashboard** → Dashboard section (home view)
- **Case Queues** → Case Management section
  - Sub-items for different queue types (expandable)
- **Workforce Management** → Workforce section
- **Accounts** → Account Management section
  - Terminated Accounts (sub-item)

### External Tools (optional)

- **Grafana** — Link to external monitoring
- **Multi-Tenant** — Link to multi-tenant tools

### Utility Navigation

- **Notifications** — With unread count badge
- **Settings** — User and app preferences
- **Help** — Documentation and support
- **Theme Toggle** — Cycle between Light, Dark, and System themes

## User Menu

**Location:** Bottom of sidebar

**Contents:**

- User avatar (initials fallback if no image)
- Analyst name
- Dropdown menu:
  - Profile
  - Preferences
  - Logout

## Layout Pattern

**Sidebar Navigation:**

- Fixed-width sidebar (256px) on the left
- Dark slate background (`slate-900`)
- White/light content area on the right
- Content area scrolls independently

**Sidebar Structure (top to bottom):**

1. Sophos logo + app name
2. Claim Case button
3. Main navigation items
4. Spacer (push utilities to bottom)
5. Utility items (Notifications, Settings, Help)
6. User menu

## Responsive Behavior

- **Desktop (≥1024px):** Full sidebar visible, 256px width
- **Tablet (768-1023px):** Collapsible sidebar, icon-only mode available
- **Mobile (<768px):** Sidebar hidden, hamburger menu triggers slide-out drawer

## Design Tokens Applied

**Colors:**

- Primary: `blue` — Claim Case button, active nav items, links
- Secondary: `emerald` — Notification badge, success states
- Neutral: `slate` — Sidebar background (`slate-900`), text, borders

**Typography:**

- Heading/Body: `Inter` — All navigation text
- Mono: `JetBrains Mono` — For any technical content

## Design Notes

- Active navigation item has blue left border accent and lighter background
- Hover states use subtle slate lightening
- Icons from lucide-react for consistency
- Notification badge shows count (red/emerald based on urgency)
- Sidebar stays dark in both light and dark modes for consistency
- Sub-navigation items are indented and collapsible
- Theme toggle cycles through Light → Dark → System modes
- Theme preference is persisted to localStorage
