// hooks/useConfirmDialog.ts
import { useState } from "react"

interface UseConfirmDialogReturn {
  isOpen: boolean
  isLoading: boolean
  openDialog: () => void
  closeDialog: () => void
  setLoading: (loading: boolean) => void
}

export function useConfirmDialog(): UseConfirmDialogReturn {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const openDialog = () => setIsOpen(true)
  const closeDialog = () => {
    setIsOpen(false)
    setIsLoading(false)
  }

  return {
    isOpen,
    isLoading,
    openDialog,
    closeDialog,
    setLoading: setIsLoading,
  }
}