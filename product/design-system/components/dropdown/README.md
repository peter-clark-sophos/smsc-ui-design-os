# Dropdown

Select component for choosing a single option from a list.

## Screenshots

- `default.png` - Dropdown with options list expanded

## Features

- Trigger button showing current selection or placeholder
- Dropdown arrow indicator
- Option list with hover states
- Disabled option styling (grayed out)

## Structure

```
┌─────────────────┐
│ Select        ▼ │
└─────────────────┘
        ↓
┌─────────────────┐
│ Sophos Central  │
│ Managed Threat  │
│ Phish Threat    │  ← (disabled/grayed)
│ Firewall        │
│ Sophos Mobile   │
└─────────────────┘
```

## Styling

- White trigger button with border
- Blue border when focused/open
- Dark dropdown menu (#374151 or similar)
- White text for options
- Grayed text for disabled options
- Hover highlight on options

## States

- **Default** - Shows placeholder "Select" with dropdown arrow
- **Open** - Menu expanded below trigger
- **Disabled option** - Grayed out, not selectable

## Usage Guidelines

- Use for single selection from 5+ options
- For fewer options, consider radio buttons
- Always include a placeholder or default selection
- Group related options if list is long

## Do's and Don'ts

✅ Do:
- Show the selected value in the trigger
- Close on selection or click outside
- Support keyboard navigation

❌ Don't:
- Use for multi-select (use checkboxes or chips)
- Make the dropdown list too long without scrolling
- Hide the dropdown arrow indicator
