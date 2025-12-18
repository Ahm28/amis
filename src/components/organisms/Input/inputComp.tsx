/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import React from 'react'
import { Controller, FieldValues, Path, useFormContext } from 'react-hook-form'

interface InputCompProps<T extends FieldValues> extends React.InputHTMLAttributes<HTMLInputElement> {
    name: Path<T>;
    label: string;
    isViewOnly?: boolean
}

const InputComp = React.forwardRef<HTMLInputElement, InputCompProps<any>>(
    ({ name, placeholder, className, label, type, required, isViewOnly, ...props }, ref) => {
        const { control } = useFormContext()
        return (
            <Controller
                name={name}
                control={control}
                render={({ 
                    field: { onChange, value },
                    fieldState: { invalid, error }
                }) => (
                    <div className='space-y-2'>
                        <Label>{label}{required && <span className='text-[#F04438]'>*</span>}</Label>

                        {
                            isViewOnly ? (
                                <div className="flex h-9 items-center">
                                    <span className="text-sm text-foreground">{value || "-"}</span>
                                </div>
                            ) : (
                                <Input
                                    type={type}
                                    placeholder={placeholder}
                                    required
                                    ref={ref}
                                    className={cn(
                                        className
                                    )}
                                    value={value}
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
                                    {...props}
                                />
                            )
                        }
                    {
                        invalid && (
                        <label className="label">
                            <div className="text-xs label-text-alt text-[#F04438]">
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
);

InputComp.displayName = "InputComp";

export default InputComp