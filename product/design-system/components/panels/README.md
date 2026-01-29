# Panels

Accordion/collapsible panel component for organizing content into expandable sections.

## Screenshots

- `default.png` - Accordion with multiple panels, one expanded

## Features

- Multiple collapsible sections
- Chevron indicator for expand/collapse state
- Only one panel expanded at a time (accordion behavior)
- Blue border highlight on selected/expanded panel

## Structure

```
┌─────────────────────────────────────────┐
│ ▷ Endpoint Protection                  │  ← Collapsed
├─────────────────────────────────────────┤
│ ▷ Firewall Management                  │  ← Collapsed
├─────────────────────────────────────────┤
│ ∨ Email Security                       │  ← Expanded
│ ┌───────────────────────────────────┐  │
│ │ Sophos Email provides advanced    │  │
│ │ protection against phishing...    │  │
│ └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

## Styling

- Light background for headers
- Chevron icon (▷ collapsed, ∨ expanded)
- Blue left border on expanded panel
- Content area with padding when expanded
- Subtle separator between panels

## States

- **Collapsed** - Shows header only with right-pointing chevron
- **Expanded** - Shows header with down chevron and content below
- **Selected** - Blue left border accent

## Usage Guidelines

- Use to organize related but distinct content sections
- Headers should clearly describe content
- Consider allowing multiple panels open if content is related

## Do's and Don'ts

✅ Do:
- Use clear, descriptive headers
- Animate open/close transitions
- Preserve scroll position on toggle

❌ Don't:
- Nest accordions within accordions
- Hide critical information in collapsed panels
- Use for very short content (not worth collapsing)
