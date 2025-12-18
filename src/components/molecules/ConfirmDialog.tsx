// components/molecules/ConfirmDialog.tsx
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
  } from "@/components/ui/alert-dialog"
  import { cn } from "@/lib/utils"
  import { AlertTriangle, CheckCircle, Info, XCircle, Loader2 } from "lucide-react"
  import { ReactNode } from "react"
  
  type ConfirmDialogVariant = "default" | "destructive" | "warning" | "success" | "info"
  
  interface ConfirmDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    onConfirm: () => void | Promise<void>
    title: string
    description?: string | ReactNode
    confirmText?: string
    cancelText?: string
    variant?: ConfirmDialogVariant
    loading?: boolean
    children?: ReactNode
    showIcon?: boolean
  }
  
  const variantConfig = {
    default: {
      icon: Info,
      iconColor: "text-blue-500",
      buttonClass: "bg-primary hover:bg-primary/90"
    },
    destructive: {
      icon: XCircle,
      iconColor: "text-destructive",
      buttonClass: "bg-destructive hover:bg-destructive/90"
    },
    warning: {
      icon: AlertTriangle,
      iconColor: "text-yellow-500",
      buttonClass: "bg-yellow-500 hover:bg-yellow-600 text-white"
    },
    success: {
      icon: CheckCircle,
      iconColor: "text-green-500",
      buttonClass: "bg-green-500 hover:bg-green-600 text-white"
    },
    info: {
      icon: Info,
      iconColor: "text-blue-500",
      buttonClass: "bg-blue-500 hover:bg-blue-600 text-white"
    }
  }
  
  export function ConfirmDialog({
    open,
    onOpenChange,
    onConfirm,
    title,
    description,
    confirmText = "Confirm",
    cancelText = "Cancel",
    variant = "default",
    loading = false,
    children,
    showIcon = true,
  }: ConfirmDialogProps) {
    const config = variantConfig[variant]
    const Icon = config.icon
  
    const handleConfirm = async (e: React.MouseEvent) => {
      e.preventDefault()
      await onConfirm()
    }
  
    return (
      <AlertDialog open={open} onOpenChange={onOpenChange}>
        <AlertDialogContent className="max-w-md">
          <AlertDialogHeader>
            <div className="flex items-start gap-4">
              {showIcon && (
                <div className={cn(
                  "flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center",
                  variant === "destructive" && "bg-destructive/10",
                  variant === "warning" && "bg-yellow-500/10",
                  variant === "success" && "bg-green-500/10",
                  variant === "info" && "bg-blue-500/10",
                  variant === "default" && "bg-primary/10"
                )}>
                  <Icon className={cn("size-5", config.iconColor)} />
                </div>
              )}
              <div className="flex-1 space-y-2">
                <AlertDialogTitle className="text-left">
                  {title}
                </AlertDialogTitle>
                {description && (
                  <AlertDialogDescription className="text-left">
                    {description}
                  </AlertDialogDescription>
                )}
              </div>
            </div>
          </AlertDialogHeader>
  
          {children && (
            <div className="py-4">
              {children}
            </div>
          )}
  
          <AlertDialogFooter className="gap-2 sm:gap-2">
            <AlertDialogCancel disabled={loading}>
              {cancelText}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirm}
              disabled={loading}
              className={cn(config.buttonClass)}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Processing...
                </>
              ) : (
                confirmText
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    )
  }