import { useState, useCallback } from 'react'

/**
 * useToast – per Engineering Excellence: user-facing feedback for all async ops.
 * Usage: const { toast, showToast } = useToast()
 *        showToast('Saved!', 'success')
 *        // In JSX: <Toast {...toast} />
 */
export function useToast() {
    const [toast, setToast] = useState(null)

    const showToast = useCallback((message, type = 'info', duration = 3500) => {
        setToast({ message, type })
        setTimeout(() => setToast(null), duration)
    }, [])

    return { toast, showToast }
}
