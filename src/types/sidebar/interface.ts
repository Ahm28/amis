import { LucideIcon } from "lucide-react"

export interface Items {
    name: string
    url: string
    icon: LucideIcon
}

export interface GroupInterface {
    nameGroup: string
    items: Items[]
}