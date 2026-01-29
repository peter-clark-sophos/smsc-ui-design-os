import { AlertTriangle } from 'lucide-react'
import type { DeleteConfirmationProps } from '@/../product/sections/notes/types'

export function DeleteConfirmation({
  isOpen,
  note,
  onCancel,
  onConfirm,
}: DeleteConfirmationProps) {
  if (!isOpen || !note) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onCancel}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          className="relative w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl shadow-2xl transform transition-all"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6">
            {/* Icon */}
            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-full bg-red-100 dark:bg-red-900/30">
              <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>

            {/* Content */}
            <div className="text-center">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                Delete Note
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Are you sure you want to delete this {note.category.toLowerCase()} note? This action cannot be undone.
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-center gap-3 mt-6">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-sm transition-colors"
              >
                Delete Note
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
