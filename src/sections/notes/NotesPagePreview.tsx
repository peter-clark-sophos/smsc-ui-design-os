import data from '@/../product/sections/notes/data.json'
import { NotesPage } from './components/NotesPage'

export default function NotesPagePreview() {
  return (
    <NotesPage
      accounts={data.accounts}
      notes={data.notes}
      onAccountChange={(accountId) => console.log('Account changed:', accountId)}
      onCreate={() => console.log('Create new note')}
      onView={(id) => console.log('View note:', id)}
      onEdit={(id) => console.log('Edit note:', id)}
      onDelete={(id) => console.log('Delete note:', id)}
    />
  )
}
