# Notes Specification

## Overview
A dedicated section where analysts can manage customer notes. Notes are linked to specific customers and support rich HTML content. The main view displays a sortable table of notes with filtering by category, and analysts create/edit notes via a modal dialog.

## User Flows
- Select a customer to view their notes
- View notes in a sortable table (category, content preview, author, timestamp)
- Filter notes by category (Billing, MDR, General)
- Create a new note via modal with category selection and HTML editor
- Edit an existing note via modal
- Delete a note with confirmation dialog

## UI Requirements
- Customer selector/filter to scope notes to a specific customer
- Table view with sortable columns: Category, Content, Created By, Created At
- Category filter dropdown (Billing, MDR, General)
- "New Note" button to open create modal
- Modal dialog with category dropdown and HTML rich text editor
- Row actions for edit and delete
- Delete confirmation dialog before removing a note

## Design References
None - uses global component library

## Configuration
- shell: true
