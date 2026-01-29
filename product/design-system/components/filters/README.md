# Filters

Side panel component for applying multiple filter criteria to a list or table.

## Screenshots

- `default.png` - Filter panel with multiple filter groups

## Features

- Panel header with title and close button
- Collapsible filter groups
- Multiple filter types (checkboxes, radio buttons, text input)
- Nested/hierarchical filters with expand arrows
- Reset and Apply action buttons

## Filter Types

- **Checkbox group** - Multi-select (e.g., Status: Healthy, Medium health, Bad health)
- **Radio group** - Single-select (e.g., Last active: 7/30/90 days)
- **Text input** - Free-form filter (e.g., IP address)
- **Hierarchical checkboxes** - Expandable nested options (e.g., Operating system > Windows, macOS, Linux)

## Structure

```
┌─────────────────────────┐
│ Filters              ✕  │
├─────────────────────────┤
│ ∨ Status               │
│   ☐ Healthy            │
│   ☐ Medium health      │
│   ☐ Bad health         │
│                        │
│ ∨ Last active          │
│   ○ Last 7 days        │
│   ○ Last 30 days       │
│   ○ Last 90 days       │
│                        │
│ ∨ IP address           │
│   [Enter an IP______]  │
│                        │
│ ∨ ☐ Operating system   │
│   ▷ ☐ Windows          │
│   ▷ ☐ macOS            │
│   ▷ ☐ Linux            │
├─────────────────────────┤
│ [Reset]      [Apply]   │
└─────────────────────────┘
```

## Styling

- White/light background
- Collapsible sections with chevron icons
- Standard form controls
- Secondary button for Reset
- Primary button for Apply

## Usage Guidelines

- Group related filters together
- Use appropriate control type for each filter
- Show active filter count in header or trigger button
- Persist filter state during session

## Do's and Don'ts

✅ Do:
- Allow resetting all filters at once
- Show which filters are active
- Collapse sections by default if many filters

❌ Don't:
- Auto-apply filters on every change (use Apply button)
- Hide the close button
- Mix unrelated filters in one group
