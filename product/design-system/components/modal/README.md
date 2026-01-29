# Modal

Dialog overlay component for focused interactions.

## Screenshots

- `default.png` - Basic modal with header, content, and actions

## Structure

```
┌─────────────────────────────────────┐
│ Header                          ✕   │
├─────────────────────────────────────┤
│                                     │
│ Content area with text, forms,      │
│ or other components...              │
│                                     │
├─────────────────────────────────────┤
│ [?]            [Cancel]    [Save]   │
└─────────────────────────────────────┘
```

## Elements

- **Header** - Title with close (×) button
- **Content** - Main body area for any content
- **Footer** - Action buttons and optional help icon
- **Backdrop** - Semi-transparent overlay behind modal

## Styling

- White background
- Rounded corners
- Dark semi-transparent backdrop (#6b7280 at ~50% opacity)
- Shadow for depth
- Centered on screen
- Close button in top-right corner

## Footer Actions

- **Help icon** - Optional, left-aligned
- **Cancel button** - Secondary style, outlined
- **Save/Primary button** - Primary style, filled blue

## Usage Guidelines

- Use for focused tasks requiring user attention
- Keep content focused on a single task
- Always provide a way to close (× button and Cancel)
- Use appropriate modal size for content

## Sizes

- **Small** - Confirmations, simple forms
- **Medium** - Standard forms, content (shown)
- **Large** - Complex forms, data tables

## Do's and Don'ts

✅ Do:
- Focus the first interactive element on open
- Close on Escape key press
- Trap focus within the modal

❌ Don't:
- Stack multiple modals
- Use for content that requires scrolling extensively
- Remove close/cancel options
