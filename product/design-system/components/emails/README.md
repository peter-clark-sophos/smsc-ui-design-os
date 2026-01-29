# Emails

Email template components for system notifications and alerts.

## Screenshots

- `default.png` - Alert Email template
- `variants.png` - Additional email template variants

## Email Types

### Alert Email
- Blue header bar with Sophos logo
- Bold title/description
- Key-value information rows (Where, How severe, etc.)
- Detailed content sections
- Help Resources section with links
- Primary CTA button ("Sign In to Sophos Central")
- Footer with legal text and social icons

### Quarantine Email
- Blue header bar with Sophos logo
- Summary header with count and date
- Link to manage messages
- Table of quarantined items (Subject, From, Actions)
- View/Release action links per row
- Footer with legal text

## Styling

- Sophos blue (#0047BB) for header
- White content background
- Blue accent for links and CTAs
- Clean table formatting
- Consistent typography hierarchy

## Structure

```
┌─────────────────────────────┐
│ [SOPHOS LOGO]               │  ← Blue header
├─────────────────────────────┤
│ Title                       │
│ Description text...         │
│                             │
│ Label:     Value            │
│ Label:     Value            │
│                             │
│ [Primary CTA Button]        │
├─────────────────────────────┤
│ Footer / Legal text         │
└─────────────────────────────┘
```

## Usage Guidelines

- Maintain consistent branding across all email types
- Keep content scannable with clear hierarchy
- Include clear call-to-action
- Ensure mobile responsiveness

## Do's and Don'ts

✅ Do:
- Use consistent header styling
- Include actionable CTAs
- Keep emails focused on one purpose

❌ Don't:
- Overload with too much content
- Use multiple competing CTAs
- Forget mobile email clients
