// =============================================================================
// Data Types
// =============================================================================

export interface Account {
  id: string
  name: string
}

export interface Analyst {
  id: string
  name: string
}

export type NoteCategory = 'Billing' | 'MDR' | 'General'

export interface Note {
  id: string
  accountId: string
  category: NoteCategory
  content: string
  createdBy: Analyst
  createdAt: string
}

// =============================================================================
// Component Props
// =============================================================================

export interface NotesPageProps {
  /** List of customer accounts for the account selector */
  accounts: Account[]
  /** List of notes to display (filtered by selected account) */
  notes: Note[]
  /** Called when user selects a different account */
  onAccountChange?: (accountId: string) => void
  /** Called when user wants to create a new note */
  onCreate?: () => void
  /** Called when user wants to view a note's full content */
  onView?: (id: string) => void
  /** Called when user wants to edit a note */
  onEdit?: (id: string) => void
  /** Called when user confirms deletion of a note */
  onDelete?: (id: string) => void
}

export interface NoteFormData {
  category: NoteCategory
  content: string
}

export interface NoteModalProps {
  /** Whether the modal is open */
  isOpen: boolean
  /** The note being edited, or undefined for create mode */
  note?: Note
  /** Called when the modal should close */
  onClose: () => void
  /** Called when the form is submitted */
  onSubmit: (data: NoteFormData) => void
}

export interface DeleteConfirmationProps {
  /** Whether the dialog is open */
  isOpen: boolean
  /** The note being deleted */
  note?: Note
  /** Called when user cancels deletion */
  onCancel: () => void
  /** Called when user confirms deletion */
  onConfirm: () => void
}
