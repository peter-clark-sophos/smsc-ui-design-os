# Component Library

This document indexes the design system components available for use across all sections. Each component has its own folder with screenshots and documentation.

## Folder Structure

```
product/design-system/components/
├── breadcrumb/
│   ├── default.png           # Screenshot(s)
│   ├── with-dropdown.png
│   └── README.md             # Component documentation
├── button/
│   ├── variants.png
│   └── README.md
├── table/
│   ├── basic.png
│   ├── with-pagination.png
│   └── README.md
└── ...
```

## How to Add Components

1. Create a folder: `product/design-system/components/<component-name>/`
2. Add screenshots (`.png`, `.jpg`, `.webp`)
3. Add documentation as `README.md` (or any `.md` file)

The documentation can include:
- Component description and purpose
- Available variants/states
- Props and configuration options
- Usage guidelines
- Do's and don'ts
- Code examples

## Component Index

- [Alert](components/alert/) - Banner alerts for info, success, warning, and error messages
- [Badges](components/badges/) - Numeric and text labels for counts and status
- [Breadcrumb](components/breadcrumb/) - Navigation breadcrumbs with optional dropdown
- [Buttons](components/buttons/) - Primary, secondary, tertiary button variants
- [Calendar](components/calendar/) - Date picker with month view
- [Card](components/card/) - Container for grouping related content
- [Checkboxes](components/checkboxes/) - Form inputs for boolean/multi-select options
- [Chips](components/chips/) - Multi-value input with removable tags
- [Dropdown](components/dropdown/) - Single-select dropdown menu
- [Emails](components/emails/) - Email templates for alerts and notifications
- [Filters](components/filters/) - Side panel with filter groups
- [Input](components/input/) - Text input fields with labels
- [Modal](components/modal/) - Dialog overlays for focused interactions
- [Overlay](components/overlay/) - Tooltip/popover for contextual info
- [Pagination](components/pagination/) - Page navigation for lists and tables
- [Panels](components/panels/) - Collapsible accordion sections
- [Progress](components/progress/) - Progress bar for loading states
- [Switch](components/switch/) - Toggle switch for on/off settings
- [Tab Menu](components/tab-menu/) - Tabbed navigation between content panels
- [Table](components/table/) - Data tables with pagination and clickable rows
- [Tags](components/tags/) - Status labels (neutral, info, success, warning, danger)
- [Tree](components/tree/) - Hierarchical selection with collapsible sections
