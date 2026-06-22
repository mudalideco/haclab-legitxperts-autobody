'use client'

import { RefreshCw } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted">
      <div className="text-center p-8">
        <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
        <p className="text-muted mb-6">{error.message || 'An unexpected error occurred'}</p>
        <button
          onClick={reset}
          className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-accent transition-colors"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Try Again
        </button>
      </div>
    </div>
  )
}