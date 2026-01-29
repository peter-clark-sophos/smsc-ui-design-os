# Buttons

Interactive button components for triggering actions.

## Screenshots

- `default.png` - Primary, Secondary, and Tertiary button variants with states

## Variants

- **Primary** - Blue filled background, white text. Use for main actions.
- **Secondary** - White/transparent background, blue border, blue text. Use for secondary actions.
- **Tertiary** - Text-only, no background or border, blue text. Use for subtle actions.

## States

- **Default** - Normal interactive state
- **Disabled** - Grayed out, non-interactive

## Button Types

- **Icon only** - Square button with just an icon (download icon shown)
- **Text only** - Button with label text
- **Icon + Text** - Combination (not shown but supported)

## Styling

- Rounded corners
- Blue (#2563eb) as primary color
- Consistent padding and height across variants
- Icons aligned center within square buttons

## Usage Guidelines

- Use Primary for the main action on a page/section
- Use Secondary for cancel, back, or alternative actions
- Use Tertiary for less prominent actions or within dense UIs
- Disabled state indicates action is not currently available

## Do's and Don'ts

✅ Do:
- Limit to one Primary button per section
- Use clear, action-oriented labels
- Maintain consistent button hierarchy

❌ Don't:
- Use multiple Primary buttons in the same context
- Disable buttons without indicating why
- Use Tertiary buttons for important actions
