import * as React from "react"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Controller, useFormContext } from "react-hook-form"
import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"

export function InputSelectComp({
    name = "",
    className = "",
    placeholder = "Pilih...",
    items = [
        {
            label: "",
            value: "*"
        }
    ],
    label = "",
    required = false,
    isViewOnly = false,
    ...props
}) {
    const { control } = useFormContext()

    return (
        <Controller 
            name={name}
            control={control}
            render={({
                field: { value, onChange },
            }) => (
                <div className='space-y-2'>
                    <Label>{label}{required && <span className='text-[#F04438]'>*</span>}</Label>

                    {
                        isViewOnly ? (
                            <div className="flex min-h-9 items-center">
                                <span className="text-sm text-foreground">{value || "-"}</span>
                            </div>
                        ) : (
                            <Select onValueChange={onChange} value={value || ""}>
                                <SelectTrigger className={cn("w-full", className)} {...props}>
                                    <SelectValue placeholder={placeholder} />
                                </SelectTrigger>
                                <SelectContent>
                                    {
                                        items && items.length > 0 ? (
                                            items.map((item, index) => (
                                                <SelectItem key={index} value={item.value}>
                                                    {item.label}
                                                </SelectItem>
                                            ))
                                        ) : (
                                            <div className="flex w-full justify-center items-center py-2">
                                                <span className="text-sm text-gray-500">Tidak ada pilihan.</span>
                                            </div>
                                        )
                                    }
                                </SelectContent>
                            </Select>
                        )
                    }
                </div>
            )}
        />
    )
}
