
import { Controller, useFormContext } from "react-hook-form"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label";

export function TextAreaComp({
    name = "",
    placeholder = "Pilih...",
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
                fieldState: { invalid, error },
            }) => (
                <div className='space-y-2'>
                    <Label>{label}{required && <span className='text-[#F04438]'>*</span>}</Label>

                    {
                        isViewOnly ? (
                            <div className="flex min-h-9 items-center">
                                <span className="text-sm text-foreground">{value || "-"}</span>
                            </div>
                        ) : (
                            <Textarea 
                                placeholder={placeholder} 
                                onChange={(event) => {
                                const value = event.target.value;
                                onChange({
                                    ...event,
                                    target: {
                                    ...event.target,
                                    value,
                                    },
                                });
                                }}
                                value={value}
                                {...props}
                            />
                        )
                    }

                    
                    {
                        invalid && (
                        <label className="label">
                            <div className="text-xs mt-2 label-text-alt text-[#F04438]">
                            {error?.message}
                            </div>
                        </label>
                        )
                    }
                </div>
            )}
        />
    )
}
