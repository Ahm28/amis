import { Label } from "@/components/ui/label"
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group"
import { Controller, useFormContext } from "react-hook-form"
import { cn } from "@/lib/utils"
import { RadioGroupCompProps } from "@/types/RadioGroup"

export function RadioGroupComp({
  name,
  label,
  items,
  className,
  required = false,
  disabled = false,
  orientation = "vertical",
  defaultValue,
  isViewOnly = false,
  ...props
}: RadioGroupCompProps) {
  const { control } = useFormContext()

  return (
    <Controller
      name={name}
      control={control}
      defaultValue={defaultValue}
      render={({
        field: { onChange, value, onBlur },
        fieldState: { invalid, error }
      }) => (
        <div className={cn("space-y-3", className)}>
          {label && (
            <Label className={cn(
              "text-sm font-medium",
              required && "after:content-['*'] after:ml-0.5 after:text-destructive",
              disabled && "opacity-50"
            )}>
              {label}
            </Label>
          )}

          {isViewOnly && value ? (
            <div className="text-sm font-medium">
              {items.find((item) => item.value === value)?.label}
            </div>
          ) : (
            <RadioGroup
              value={value}
              onValueChange={onChange}
              onBlur={onBlur}
              disabled={disabled}
              className={cn(
                "gap-3",
                orientation === "horizontal" && "flex flex-wrap items-center"
              )}
              {...props}
            >
              {items.map((item) => (
                <div
                  key={item.value}
                  className={cn(
                    "flex items-center gap-2 space-y-0",
                  )}
                >
                  <RadioGroupItem
                    value={item.value}
                    id={`${name}-${item.value}`}
                    disabled={disabled || item.disabled}
                    className={cn(
                      (disabled || item.disabled) && "cursor-not-allowed opacity-50"
                    )}
                  />
                  <Label
                    htmlFor={`${name}-${item.value}`}
                    className={cn(
                      "font-normal cursor-pointer text-sm",
                      (disabled || item.disabled) && "cursor-not-allowed opacity-50"
                    )}
                  >
                    {item.label}
                  </Label>
                  {item.description && (
                    <p className={cn(
                      "text-sm text-muted-foreground ml-2",
                      (disabled || item.disabled) && "opacity-50"
                    )}>
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </RadioGroup>
          )}

          {invalid && error && (
            <p className="text-sm text-destructive mt-1.5">
              {error.message}
            </p>
          )}
        </div>
      )}
    />
  )
}