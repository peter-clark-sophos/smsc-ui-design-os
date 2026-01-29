# Progress

Progress bar component for showing operation progress.

## Screenshots

- `default.png` - Linear progress bar with trigger buttons

## Features

- Horizontal progress bar
- Visual indication of completion percentage
- Can be triggered/reset programmatically

## Structure

```
[Trigger Loading] [Reset]

[████████████████████░░░░░░░░]
 ← Filled portion   → Empty portion
```

## Styling

- Blue (#2563eb) filled portion
- Light gray unfilled portion
- Rounded ends (pill shape)
- Full width or contained width
- Thin height (~8px)

## States

- **Empty** - All gray (0%)
- **Partial** - Blue fills from left to right
- **Complete** - All blue (100%)
- **Indeterminate** - Animated (for unknown duration)

## Usage Guidelines

- Use for operations with known duration/progress
- Update smoothly, not in large jumps
- Consider showing percentage text alongside
- Use indeterminate for unknown durations

## Do's and Don'ts

✅ Do:
- Provide visual feedback that progress is occurring
- Use for file uploads, installations, loading
- Combine with status text when helpful

❌ Don't:
- Use for very fast operations (show nothing or spinner)
- Let progress go backwards
- Use multiple progress bars in the same view
