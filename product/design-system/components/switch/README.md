# Switch

Toggle switch component for binary on/off settings.

## Screenshots

- `default.png` - Switch in off state

## Structure

```
OFF: [○    ]
ON:  [    ●]
```

## Styling

- Pill-shaped track
- Circular toggle knob
- Gray track when off
- Blue track when on (not shown, assumed)
- White toggle knob
- Smooth animation between states

## States

- **Off** - Gray track, toggle on left
- **On** - Blue track, toggle on right
- **Disabled** - Reduced opacity, non-interactive

## Usage Guidelines

- Use for immediate binary settings (no save button needed)
- Effect should be instant upon toggle
- Pair with a label describing the setting
- Consider showing on/off text for accessibility

## Comparison with Checkbox

| Switch | Checkbox |
|--------|----------|
| Immediate effect | Often requires form submit |
| Binary only | Can be indeterminate |
| More visual | More compact |

## Do's and Don'ts

✅ Do:
- Apply changes immediately on toggle
- Provide clear labels
- Use for settings, not form fields

❌ Don't:
- Use in forms that have a submit button
- Use without a label
- Use for actions that can't be easily undone
