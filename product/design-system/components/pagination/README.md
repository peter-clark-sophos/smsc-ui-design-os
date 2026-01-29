# Pagination

Navigation component for moving between pages of content.

## Screenshots

- `default.png` - Pagination with page numbers and navigation arrows

## Structure

```
«  <  [1]  2  3  4  5  >  »
```

## Elements

- **First page** (`«`) - Jump to first page
- **Previous** (`<`) - Go to previous page
- **Page numbers** - Direct page links
- **Current page** - Highlighted/selected (blue background)
- **Next** (`>`) - Go to next page
- **Last page** (`»`) - Jump to last page

## Styling

- Current page: Blue (#2563eb) background, white text
- Other pages: No background, dark text
- Navigation arrows: Same styling as page numbers
- Centered alignment
- Adequate spacing between items

## Usage Guidelines

- Use for tables, lists, or grids with many items
- Show a reasonable number of page links (5-7)
- Always include first/last navigation for long lists
- Consider showing total pages or items count

## Variants

- With total count ("Page 1 of 50")
- With items per page selector
- Compact (arrows only, no page numbers)

## Do's and Don'ts

✅ Do:
- Highlight current page clearly
- Disable navigation when at first/last page
- Maintain consistent position on page

❌ Don't:
- Show all page numbers for very long lists
- Make click targets too small
- Remove navigation arrows
