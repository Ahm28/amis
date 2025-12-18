// components/molecules/ConfirmDialogVariants.tsx
import { ConfirmDialog } from "./ConfirmDialog"
import { ReactNode } from "react"

interface BaseDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void | Promise<void>
  loading?: boolean
  title?: string
  description?: string | ReactNode
  children?: ReactNode
}

// Delete Confirmation Dialog
export function DeleteConfirmDialog({
  open,
  onOpenChange,
  onConfirm,
  loading = false,
  title = "Are you sure?",
  description = "This action cannot be undone. This will permanently delete the data from the servers.",
  children,
}: BaseDialogProps) {
  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      onConfirm={onConfirm}
      title={title}
      description={description}
      confirmText="Delete"
      cancelText="Cancel"
      variant="destructive"
      loading={loading}
    >
      {children}
    </ConfirmDialog>
  )
}

// Save/Create Confirmation Dialog
export function SaveConfirmDialog({
  open,
  onOpenChange,
  onConfirm,
  loading = false,
  title = "Save changes?",
  description = "Are you sure you want to save these changes?",
  children,
}: BaseDialogProps) {
  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      onConfirm={onConfirm}
      title={title}
      description={description}
      confirmText="Save"
      cancelText="Cancel"
      variant="success"
      loading={loading}
    >
      {children}
    </ConfirmDialog>
  )
}

// Warning Dialog
export function WarningConfirmDialog({
  open,
  onOpenChange,
  onConfirm,
  loading = false,
  title = "Warning",
  description = "Please review your action carefully before proceeding.",
  children,
}: BaseDialogProps) {
  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      onConfirm={onConfirm}
      title={title}
      description={description}
      confirmText="Proceed"
      cancelText="Cancel"
      variant="warning"
      loading={loading}
    >
      {children}
    </ConfirmDialog>
  )
}

// Info Dialog
export function InfoConfirmDialog({
  open,
  onOpenChange,
  onConfirm,
  loading = false,
  title = "Information",
  description,
  children,
}: BaseDialogProps) {
  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      onConfirm={onConfirm}
      title={title}
      description={description}
      confirmText="OK"
      cancelText="Cancel"
      variant="info"
      loading={loading}
    >
      {children}
    </ConfirmDialog>
  )
}

// Publish/Submit Dialog
export function SubmitConfirmDialog({
  open,
  onOpenChange,
  onConfirm,
  loading = false,
  title = "Submit?",
  description = "Are you sure you want to submit this form?",
  children,
}: BaseDialogProps) {
  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      onConfirm={onConfirm}
      title={title}
      description={description}
      confirmText="Submit"
      cancelText="Cancel"
      variant="default"
      loading={loading}
    >
      {children}
    </ConfirmDialog>
  )
}