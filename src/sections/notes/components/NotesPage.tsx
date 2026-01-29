import { useState, useMemo } from 'react'
import { Plus, ChevronDown, ChevronUp, Pencil, Trash2, FileText } from 'lucide-react'
import type { NotesPageProps, Note, NoteCategory } from '@/../product/sections/notes/types'
import { NoteModal } from './NoteModal'
import { DeleteConfirmation } from './DeleteConfirmation'

type SortField = 'category' | 'content' | 'createdBy' | 'createdAt'
type SortDirection = 'asc' | 'desc'

const CATEGORY_COLORS: Record<NoteCategory, { bg: string; text: string; darkBg: string; darkText: string }> = {
  Billing: {
    bg: 'bg-amber-100',
    text: 'text-amber-800',
    darkBg: 'dark:bg-amber-900/30',
    darkText: 'dark:text-amber-300',
  },
  MDR: {
    bg: 'bg-blue-100',
    text: 'text-blue-800',
    darkBg: 'dark:bg-blue-900/30',
    darkText: 'dark:text-blue-300',
  },
  General: {
    bg: 'bg-slate-100',
    text: 'text-slate-700',
    darkBg: 'dark:bg-slate-700',
    darkText: 'dark:text-slate-300',
  },
}

function stripHtml(html: string): string {
  const div = document.createElement('div')
  div.innerHTML = html
  return div.textContent || div.innerText || ''
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date)
}

export function NotesPage({
  accounts,
  notes,
  onAccountChange,
  onCreate,
  onEdit,
  onDelete,
}: NotesPageProps) {
  const [selectedAccountId, setSelectedAccountId] = useState<string>(accounts[0]?.id || '')
  const [categoryFilter, setCategoryFilter] = useState<NoteCategory | 'all'>('all')
  const [sortField, setSortField] = useState<SortField>('createdAt')
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc')
  
  // Modal states
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [editingNote, setEditingNote] = useState<Note | undefined>(undefined)
  const [deletingNote, setDeletingNote] = useState<Note | undefined>(undefined)

  const selectedAccount = accounts.find((a) => a.id === selectedAccountId)

  // Filter notes by selected account and category
  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const matchesAccount = note.accountId === selectedAccountId
      const matchesCategory = categoryFilter === 'all' || note.category === categoryFilter
      return matchesAccount && matchesCategory
    })
  }, [notes, selectedAccountId, categoryFilter])

  // Sort notes
  const sortedNotes = useMemo(() => {
    return [...filteredNotes].sort((a, b) => {
      let comparison = 0
      switch (sortField) {
        case 'category':
          comparison = a.category.localeCompare(b.category)
          break
        case 'content':
          comparison = stripHtml(a.content).localeCompare(stripHtml(b.content))
          break
        case 'createdBy':
          comparison = a.createdBy.name.localeCompare(b.createdBy.name)
          break
        case 'createdAt':
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          break
      }
      return sortDirection === 'asc' ? comparison : -comparison
    })
  }, [filteredNotes, sortField, sortDirection])

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const handleAccountChange = (accountId: string) => {
    setSelectedAccountId(accountId)
    onAccountChange?.(accountId)
  }

  const handleCreateClick = () => {
    setIsCreateModalOpen(true)
    onCreate?.()
  }

  const handleEditClick = (note: Note) => {
    setEditingNote(note)
    onEdit?.(note.id)
  }

  const handleDeleteClick = (note: Note) => {
    setDeletingNote(note)
  }

  const handleConfirmDelete = () => {
    if (deletingNote) {
      onDelete?.(deletingNote.id)
      setDeletingNote(undefined)
    }
  }

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <ChevronDown className="w-4 h-4 text-slate-400 dark:text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity" />
    }
    return sortDirection === 'asc' ? (
      <ChevronUp className="w-4 h-4 text-blue-600 dark:text-blue-400" />
    ) : (
      <ChevronDown className="w-4 h-4 text-blue-600 dark:text-blue-400" />
    )
  }

  return (
    <div className="min-h-full bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">
                Customer Notes
              </h1>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Manage notes for your customer accounts
              </p>
            </div>
            <button
              type="button"
              onClick={handleCreateClick}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4" />
              New Note
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Account Selector */}
          <div className="flex-1 max-w-xs">
            <label htmlFor="account-select" className="block text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5">
              Customer Account
            </label>
            <select
              id="account-select"
              value={selectedAccountId}
              onChange={(e) => handleAccountChange(e.target.value)}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            >
              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.name}
                </option>
              ))}
            </select>
          </div>

          {/* Category Filter */}
          <div className="w-40">
            <label htmlFor="category-filter" className="block text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5">
              Category
            </label>
            <select
              id="category-filter"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as NoteCategory | 'all')}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            >
              <option value="all">All Categories</option>
              <option value="Billing">Billing</option>
              <option value="MDR">MDR</option>
              <option value="General">General</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
          {sortedNotes.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 px-4">
              <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center mb-4">
                <FileText className="w-8 h-8 text-slate-400 dark:text-slate-500" />
              </div>
              <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-1">
                No notes found
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 text-center max-w-sm">
                {categoryFilter !== 'all'
                  ? `No ${categoryFilter} notes for ${selectedAccount?.name || 'this account'}.`
                  : `No notes yet for ${selectedAccount?.name || 'this account'}. Create your first note to get started.`}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
                    <th className="text-left px-6 py-3">
                      <button
                        type="button"
                        onClick={() => handleSort('category')}
                        className="group inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide hover:text-slate-900 dark:hover:text-white transition-colors"
                      >
                        Category
                        <SortIcon field="category" />
                      </button>
                    </th>
                    <th className="text-left px-6 py-3">
                      <button
                        type="button"
                        onClick={() => handleSort('content')}
                        className="group inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide hover:text-slate-900 dark:hover:text-white transition-colors"
                      >
                        Content
                        <SortIcon field="content" />
                      </button>
                    </th>
                    <th className="text-left px-6 py-3">
                      <button
                        type="button"
                        onClick={() => handleSort('createdBy')}
                        className="group inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide hover:text-slate-900 dark:hover:text-white transition-colors"
                      >
                        Created By
                        <SortIcon field="createdBy" />
                      </button>
                    </th>
                    <th className="text-left px-6 py-3">
                      <button
                        type="button"
                        onClick={() => handleSort('createdAt')}
                        className="group inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide hover:text-slate-900 dark:hover:text-white transition-colors"
                      >
                        Created At
                        <SortIcon field="createdAt" />
                      </button>
                    </th>
                    <th className="text-right px-6 py-3">
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide">
                        Actions
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                  {sortedNotes.map((note) => {
                    const categoryColor = CATEGORY_COLORS[note.category]
                    return (
                      <tr
                        key={note.id}
                        className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${categoryColor.bg} ${categoryColor.text} ${categoryColor.darkBg} ${categoryColor.darkText}`}
                          >
                            {note.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 max-w-md">
                          <p className="text-sm text-slate-900 dark:text-white line-clamp-2">
                            {stripHtml(note.content)}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-slate-700 dark:text-slate-300">
                            {note.createdBy.name}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-slate-500 dark:text-slate-400 whitespace-nowrap">
                            {formatDate(note.createdAt)}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              type="button"
                              onClick={() => handleEditClick(note)}
                              className="p-2 text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                              aria-label="Edit note"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteClick(note)}
                              className="p-2 text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                              aria-label="Delete note"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Results count */}
        {sortedNotes.length > 0 && (
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
            Showing {sortedNotes.length} {sortedNotes.length === 1 ? 'note' : 'notes'}
            {categoryFilter !== 'all' && ` in ${categoryFilter}`}
          </p>
        )}
      </div>

      {/* Create/Edit Modal */}
      <NoteModal
        isOpen={isCreateModalOpen || !!editingNote}
        note={editingNote}
        onClose={() => {
          setIsCreateModalOpen(false)
          setEditingNote(undefined)
        }}
        onSubmit={(data) => {
          console.log('Submit note:', data)
          setIsCreateModalOpen(false)
          setEditingNote(undefined)
        }}
      />

      {/* Delete Confirmation */}
      <DeleteConfirmation
        isOpen={!!deletingNote}
        note={deletingNote}
        onCancel={() => setDeletingNote(undefined)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
