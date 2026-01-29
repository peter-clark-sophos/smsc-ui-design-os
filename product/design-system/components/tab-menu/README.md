# Tab Menu

Tabbed navigation component for switching between content panels.

## Screenshots

- `default.png` - Horizontal tab menu with active tab

## Structure

```
┌────────────┬───────┬──────────┬────────┬────────┐
│ Computers  │ Users │ Managed  │ Mobile │ Server │
└────────────┴───────┴──────────┴────────┴────────┘
┌─────────────────────────────────────────────────┐
│ Lorem ipsum dolor sit amet, consectetur...     │
│ quis nostrud exercitation ullamco laboris...   │
└─────────────────────────────────────────────────┘
```

## Styling

- **Active tab** - Blue (#2563eb) background, white text
- **Inactive tabs** - No background, dark text
- **Disabled tabs** - Grayed out text (not shown)
- Horizontal layout
- Rounded corners on tabs
- Content area below tabs

## States

- **Active** - Selected tab with blue background
- **Inactive** - Unselected, clickable
- **Hover** - Subtle highlight (not shown)
- **Disabled** - Grayed, non-clickable

## Usage Guidelines

- Use for organizing related content that users need to switch between
- Keep tab labels short (1-2 words)
- Show 3-7 tabs; use dropdown for more
- Tab content should be independent (not a sequence)

## Do's and Don'ts

✅ Do:
- Clearly indicate the active tab
- Keep tab labels concise
- Load content without page refresh

❌ Don't:
- Use for sequential steps (use stepper instead)
- Have too many tabs (consider vertical tabs or menu)
- Make tabs look like buttons
