# Calendar

Date picker component with month view for selecting dates.

## Screenshots

- `default.png` - Calendar picker with input field and dropdown

## Features

- Month/year navigation with arrows
- Week starts on Sunday
- Current date highlighting
- Selected date indication (bordered)
- Dark theme styling

## Structure

```
[Input field with calendar icon]
        ↓ (dropdown)
┌─────────────────────────┐
│  <  January 2026  >     │
│ Su Mo Tu We Th Fr Sa    │
│           1  2  3       │
│  4  5  6  7  8  9 10    │
│ 11 12 13 14 15 16 17    │
│ 18 19 20 21 22 23 24    │
│ 25 26 27 [29] 30 31     │
└─────────────────────────┘
```

## Styling

- Dark background (#1f2937 or similar)
- White/light gray text
- Rounded dropdown container
- Navigation arrows on either side of month/year
- Grid layout for days

## Usage Guidelines

- Use for single date selection
- Input field shows selected date in readable format
- Calendar icon triggers the dropdown
- Click outside to close

## Do's and Don'ts

✅ Do:
- Show current month by default
- Highlight today's date
- Allow keyboard navigation

❌ Don't:
- Use for date range selection (use a range picker instead)
- Hide the selected date from the input field
