# Overlay

Tooltip/popover component for displaying contextual information.

## Screenshots

- `default.png` - Overlay panel triggered by button

## Features

- Triggered by button click or hover
- Dark background tooltip/popover
- Supports text content and links
- Positioned relative to trigger element

## Structure

```
[Open Overlay Panel]  ← Trigger button
        ↓
┌────────────────────────────────────────┐
│ This is an example of an overlay panel.│
│ Learn more                             │  ← Link
└────────────────────────────────────────┘
```

## Styling

- Dark background (#374151 or similar)
- White text
- Blue links
- Rounded corners
- Positioned below/beside trigger
- Arrow pointing to trigger (optional)

## Usage Guidelines

- Use for supplementary information that doesn't fit inline
- Keep content concise
- Include links for more details if needed
- Ensure overlay doesn't block important content

## Do's and Don'ts

✅ Do:
- Position to avoid viewport edges
- Provide a clear trigger
- Keep content brief

❌ Don't:
- Put critical information only in overlays
- Use for long-form content
- Make overlays difficult to dismiss
