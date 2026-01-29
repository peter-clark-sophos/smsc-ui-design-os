# Card

Container component for grouping related content.

## Screenshots

- `default.png` - Basic card with title and description

## Structure

```
┌─────────────────────────────────────┐
│ Title (bold)                        │
│                                     │
│ Description text that can span      │
│ multiple lines...                   │
└─────────────────────────────────────┘
```

## Styling

- Light gray background (#f9fafb or similar)
- Subtle left border accent (light gray)
- Rounded corners
- Generous padding
- No shadow (flat design)

## Content

- **Title** - Bold heading text
- **Description** - Regular weight body text, can be multi-line

## Usage Guidelines

- Use to group related content visually
- Can contain any content (text, images, actions)
- Maintain consistent spacing between cards in a grid/list

## Variants (potential)

- With actions (buttons, links)
- With header/footer sections
- With icons or images
- Clickable/hoverable cards

## Do's and Don'ts

✅ Do:
- Keep content focused and related
- Use consistent card sizes in a grid
- Provide adequate padding

❌ Don't:
- Nest cards within cards
- Overload with too much content
- Use for single pieces of content that don't need grouping
