# Input

Text input field for form data entry.

## Screenshots

- `default.png` - Basic text input with label
- `variants.png` - Additional input states/variants

## Structure

```
First name
┌─────────────────────────┐
│                         │
└─────────────────────────┘
```

## Elements

- **Label** - Text above the input describing the expected value
- **Input field** - Text entry area with border

## Styling

- Label in regular weight, positioned above input
- Rounded corners on input
- Light gray border
- White background
- Adequate padding inside input
- Blue border on focus (not shown in screenshot)

## States

- **Default** - Empty input ready for entry
- **Focused** - Blue border highlight
- **Filled** - Shows entered text
- **Error** - Red border with error message
- **Disabled** - Grayed out, non-interactive

## Usage Guidelines

- Always include a label for accessibility
- Use placeholder text sparingly (not as a label replacement)
- Indicate required fields
- Show validation errors inline below the input

## Do's and Don'ts

✅ Do:
- Use appropriate input types (email, tel, number)
- Provide clear labels
- Show validation feedback

❌ Don't:
- Use placeholder as the only label
- Make inputs too narrow for expected content
- Hide labels on focus
