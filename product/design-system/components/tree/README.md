# Tree

Hierarchical selection component with collapsible sections and radio options.

## Screenshots

- `default.png` - Collapsible section with radio button options

## Features

- Collapsible parent section
- Radio button options within section
- Single selection within group
- Chevron indicator for expand/collapse

## Structure

```
∨ Last active          ← Collapsible header
    ○ Last 7 days      ← Radio option
    ○ Last 30 days     ← Radio option
    ○ Last 90 days     ← Radio option
```

## Styling

- Bold section header with chevron
- Indented child options
- Standard radio button styling
- Down chevron (∨) when expanded
- Right chevron (▷) when collapsed

## States

- **Expanded** - Shows child options with down chevron
- **Collapsed** - Shows header only with right chevron
- **Selected** - Filled radio button for chosen option

## Usage Guidelines

- Use for hierarchical or grouped filter options
- Use radio buttons when only one option can be selected
- Use checkboxes when multiple options can be selected
- Keep hierarchy shallow (2-3 levels max)

## Related Components

- **Panels** - Similar collapsible pattern for content
- **Filters** - Often uses tree structure for filter groups
- **Dropdown** - Alternative for flat option lists

## Do's and Don'ts

✅ Do:
- Clearly indicate expand/collapse state
- Use appropriate selection control (radio vs checkbox)
- Indent children consistently

❌ Don't:
- Nest too deeply (more than 3 levels)
- Mix radio and checkbox in same group
- Hide the only available option
