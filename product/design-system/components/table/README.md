# Table

Data table component for displaying structured data in rows and columns.

## Screenshots

- `default.png` - Table with columns, clickable rows, and pagination

## Features

- Column headers with labels
- Clickable row links (blue text)
- Pagination integrated below table
- Clean row separation

## Structure

```
┌──────────────────┬─────────┬─────────────────────┐
│ Group            │ Members │ Description         │
├──────────────────┼─────────┼─────────────────────┤
│ A Finance        │ 8       │ This is a description│
│ A Finance (COBP) │ 7       │ This is a description│
│ A IT Support     │ 6       │ This is a description│
│ ...              │ ...     │ ...                 │
├──────────────────┴─────────┴─────────────────────┤
│        «  <  [1]  2  3  >  »                     │
└──────────────────────────────────────────────────┘
```

## Styling

- Light gray header row
- White body rows
- Subtle row borders/separators
- Blue (#2563eb) links for clickable content
- Left-aligned text (numbers can be center/right)
- Integrated pagination (see pagination component)

## Columns

- **Text column** - Plain text content
- **Link column** - Clickable blue text (Group names shown)
- **Number column** - Numeric values
- **Action column** - Buttons/icons (not shown)

## Usage Guidelines

- Use for structured data with multiple attributes
- Make primary identifiers clickable when they link somewhere
- Include pagination for large datasets
- Consider sorting and filtering capabilities

## Do's and Don'ts

✅ Do:
- Keep column headers short and clear
- Align data appropriately (text left, numbers right)
- Provide pagination for 10+ items

❌ Don't:
- Overload with too many columns
- Hide important data requiring horizontal scroll
- Use for simple lists (use a list component)
