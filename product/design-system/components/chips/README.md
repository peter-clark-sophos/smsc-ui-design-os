# Chips

Input component for displaying and managing multiple selected values as removable tags.

## Screenshots

- `default.png` - Chip input with multiple selected items
- `variants.png` - Additional chip variants

## Features

- Multiple values displayed as individual chips
- Each chip has a remove (×) button
- Text input for adding new chips
- Inline display within input container

## Structure

```
┌─────────────────────────────────────────────┐
│ [one ×] [two ×] [three ×] |                 │
└─────────────────────────────────────────────┘
```

## Styling

- Light gray background for each chip
- Rounded pill shape
- Small × icon for removal
- Standard input border for container
- Chips flow inline with text cursor

## Usage Guidelines

- Use for multi-select inputs where selections should be visible
- Use for tag/keyword inputs
- Use for email address inputs (multiple recipients)
- Allow users to type and press Enter to add new chips

## Do's and Don'ts

✅ Do:
- Provide visual feedback when adding/removing chips
- Allow keyboard navigation between chips
- Truncate long chip text if needed

❌ Don't:
- Use for single-value selection (use dropdown instead)
- Allow duplicate values
- Make chips too small to read or click
