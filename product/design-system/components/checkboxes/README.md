# Checkboxes

Form input component for boolean or multi-select options.

## Screenshots

- `default.png` - Checkbox states (Enabled, Disabled checked, Disabled unchecked)

## States

- **Enabled (unchecked)** - Interactive, empty checkbox
- **Disabled while checked** - Non-interactive, shows checked state, grayed out
- **Disabled & unchecked** - Non-interactive, empty, grayed out

## Styling

- Square shape with rounded corners
- Light gray border when unchecked
- Blue fill with white checkmark when checked
- Grayed out appearance for disabled states
- Label text aligned to the right of the checkbox

## Structure

```
[☐] Label text
[☑] Label text (checked)
[☐] Label text (disabled, grayed)
```

## Usage Guidelines

- Use for binary choices (on/off, yes/no)
- Use for multi-select lists where multiple options can be selected
- Always include a label for accessibility
- Group related checkboxes together

## Do's and Don'ts

✅ Do:
- Provide clear, concise labels
- Use for optional settings
- Group related options

❌ Don't:
- Use when only one option should be selected (use radio buttons)
- Use without labels
- Pre-check options that have legal/privacy implications
