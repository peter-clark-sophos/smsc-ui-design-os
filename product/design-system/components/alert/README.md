# Alert

Banner-style alert component for displaying important messages to users.

## Screenshots

- `default.png` - All alert variants (Info, Success, Warn, Error, Custom)

## Variants

- **Info** - Blue background, info icon. Use for neutral informational messages.
- **Success** - Green background, checkmark icon. Use for successful operations.
- **Warn** - Yellow/orange background, warning triangle icon. Use for warnings.
- **Error** - Red/pink background, error icon. Use for errors and critical issues.
- **Custom** - Can include links and action buttons.

## Usage Guidelines

- Place at the top of the content area, full width
- Include a clear, bold title followed by descriptive text
- Use appropriate icon for each alert type
- Can optionally include inline links (styled in blue)
- Can optionally include action buttons at the bottom

## Structure

```
[Icon] Title (bold)
       Description text that can span multiple lines...
       [Optional: Button 1] [Button 2]
```

## Do's and Don'ts

✅ Do:
- Use concise, actionable messaging
- Match the alert type to the severity of the message
- Include a clear call-to-action when applicable

❌ Don't:
- Stack multiple alerts of the same type
- Use alerts for non-critical information that could be inline text
- Use error alerts for warnings or vice versa
