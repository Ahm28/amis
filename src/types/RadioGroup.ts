interface RadioGroupItemType {
    value: string
    label: string
    description?: string
    disabled?: boolean
}
  
export interface RadioGroupCompProps {
    name: string
    label?: string
    items: RadioGroupItemType[]
    className?: string
    required?: boolean
    disabled?: boolean
    orientation?: "vertical" | "horizontal"
    defaultValue?: string,
    isViewOnly?: boolean
}