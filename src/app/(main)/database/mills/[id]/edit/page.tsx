/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { BreadcrumbComp } from '@/components/molecules/BreadcrumComp'
import { CardComp } from '@/components/organisms/Card/CardComp'
import InputComp from '@/components/organisms/Input/inputComp'
import { InputSelectComp } from '@/components/organisms/Input/InputSelectComp'
import { TextAreaComp } from '@/components/organisms/Input/TextAreaComp'
import { Loader2, Send, X } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'
import { FormProvider, useForm, useFieldArray } from 'react-hook-form'
import { Separator } from '@/components/ui/separator'
import { RadioGroupComp } from '@/components/molecules/RadioGroupComp'
import { getDetailMills, putUpdateMills } from '@/lib/api/database'
import { DetailMillsInterface } from '@/types/Database/interface'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { UpdateMillsSchemaType } from '@/types/Database/validation'

const breadcrumbItems = [
    { name: 'Manage Mills', link: '/database/mills' },
    { name: 'Edit Mills', link: '/database/mills/add' }
]

const continentOptions = [
    { label: 'Asia', value: 'asia' },
    { label: 'Europe', value: 'europe' },
    { label: 'North America', value: 'north_america' },
    { label: 'South America', value: 'south_america' },
    { label: 'Africa', value: 'africa' },
    { label: 'Oceania', value: 'oceania' },
]

export default function EditMills() {
    const router = useRouter()
    const pathName = usePathname()

    const arrayPath = pathName.split('/') || ''
    const id = arrayPath[arrayPath.length - 2]


    const methods = useForm({
        defaultValues: {
            warehouse: '',
            millsName: '',
            abbreviation: '',
            officePhone: '',
            continent: 'asia',
            address: '',
            contactPersons: [
                {
                    name: '',
                    phone: '',
                    email: '',
                    whatsapp: '',
                    zalo: '',
                    wechat: '',
                }
            ],
            freightCost: '',
        }
    });

    const { reset, control } = methods;

    const { data } = useQuery<DetailMillsInterface>({
        queryKey: ['mills', id],
        enabled: Boolean(id),
        queryFn: async () => {
            const res = await getDetailMills(id);
            return res.data.data as DetailMillsInterface;
        }
    });

    const updateMills = useMutation({
        mutationFn: async (data: UpdateMillsSchemaType) => {
            return putUpdateMills(data, id)
        },
        onSuccess: () => {
            // toast({
            //     title: "Success",
            //     description: "Mills created successfully",
            // })
            router.push('/database/mills')
        },
        onError: (error: any) => {
            // toast({
            //     title: "Error",
            //     description: error?.message || "Failed to create mills",
            //     variant: "destructive",
            // })
        }
    })

    const handleCancel = () => {
        if (methods.formState.isDirty) {
            const confirmed = window.confirm('You have unsaved changes. Are you sure you want to leave?')
            if (!confirmed) return
        }
        router.back()
    }

    useEffect(() => {
        if (!data) return;

        reset({
            millsName: data.millsName,
            abbreviation: data.abbrevation,
            officePhone: data.officePhone,
            continent: data.continent,
            address: data.address,
            contactPersons: data.contactPerson.map((person) => ({
                name: person.name,
                phone: person.phone,
                email: person.email,
                whatsapp: person.whatsapp,
                zalo: person.zalo,
                wechat: person.wechat
            })),
            freightCost: data.freightCost,
            warehouse: data.warehouse
        });
    }, [data, reset]);

    const { fields } = useFieldArray({
        control,
        name: "contactPersons"
    })

    const onSubmit = (data: any) => {
        updateMills.mutate(data)
    }

    const isSubmitting = updateMills.isPending

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-6 space-y-6 sm:space-y-8 lg:space-y-10">
            {/* Breadcrumb */}
            <BreadcrumbComp items={breadcrumbItems} />

            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                <h2 className='text-xl sm:text-2xl font-semibold'>Edit Mills</h2>
                <div className="flex gap-2 sm:gap-3">
                    <Button 
                        variant='outline' 
                        onClick={handleCancel}
                        disabled={isSubmitting}
                        className="flex-1 sm:flex-none"
                    >
                        <X className="mr-2 size-4" />
                        Cancel
                    </Button>
                    <Button 
                        onClick={methods.handleSubmit(onSubmit)}
                        disabled={isSubmitting}
                        className="flex-1 sm:flex-none"
                    > 
                        {isSubmitting ? (
                            <>
                                <Loader2 className="mr-2 size-4 animate-spin" />
                                Updatingz...
                            </>
                        ) : (
                            <>
                                <Send className="mr-2 size-4" />
                                Update
                            </>
                        )}
                    </Button>
                </div>
            </div>

            {/* Form Section */}
            <CardComp label='General Information'>
                <FormProvider {...methods}>
                    <form className="space-y-6">
                        {/* Mills Information */}
                        <div className="space-y-4">
                            <RadioGroupComp 
                                name='warehouse'
                                required
                                orientation='horizontal'
                                className='flex gap-3'
                                items={[
                                    {
                                        label: "ARV Warehouse",
                                        value: "arv"
                                    },
                                    {
                                        label: "Mills Warehouse",
                                        value: "mills"
                                    }
                                ]} 
                            />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                                <InputComp 
                                    label='Mills Name' 
                                    name='millsName' 
                                    placeholder='Enter mills name' 
                                    required 
                                />
                                <InputComp 
                                    label='Abbreviation' 
                                    name='abbreviation' 
                                    placeholder='e.g., ABC Mills' 
                                    required 
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                                <InputComp 
                                    label='Office Phone No' 
                                    name='officePhone' 
                                    type='tel'
                                    placeholder='+60 12-345 6789' 
                                    required 
                                />
                                <InputSelectComp 
                                    label='Continent' 
                                    name='continent' 
                                    placeholder='Select a continent' 
                                    required 
                                    items={continentOptions}
                                />
                            </div>

                            <div className="grid grid-cols-1">
                                <TextAreaComp 
                                    label='Address' 
                                    name='address' 
                                    placeholder='Enter complete address...' 
                                    required 
                                />
                            </div>
                        </div>

                        <Separator />

                        {/* Contact Persons Section */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg font-semibold text-primary">Contact Person</h3>
                            </div>

                            {fields.map((field, index) => (
                                <div key={field.id} className="space-y-4 p-4 sm:p-6 border rounded-lg bg-muted/30">
                                    <div className="flex justify-between items-center mb-2">
                                        <h4 className="text-sm font-medium">
                                            Contact Person {fields.length > 1 ? `#${index + 1}` : ''}
                                        </h4>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                                        <InputComp 
                                            label='Contact Person Name' 
                                            name={`contactPersons.${index}.name`} 
                                            placeholder='John Doe' 
                                            required 
                                        />
                                        <InputComp 
                                            label='Phone Number' 
                                            name={`contactPersons.${index}.phone`} 
                                            type='tel'
                                            placeholder='+60 12-345 6789' 
                                            required 
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                                        <InputComp 
                                            label='Email' 
                                            name={`contactPersons.${index}.email`} 
                                            type='email'
                                            placeholder='johndoe@example.com' 
                                            required 
                                        />
                                        <InputComp 
                                            label='WhatsApp Number' 
                                            name={`contactPersons.${index}.whatsapp`} 
                                            type='tel'
                                            placeholder='+60 12-345 6789' 
                                            required 
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                                        <InputComp 
                                            label='Zalo' 
                                            name={`contactPersons.${index}.zalo`} 
                                            placeholder='Enter Zalo ID (Optional)' 
                                        />
                                        <InputComp 
                                            label='WeChat' 
                                            name={`contactPersons.${index}.wechat`} 
                                            placeholder='Enter WeChat ID (Optional)' 
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <Separator />

                        {/* Freight Cost Section */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-primary">Freight Cost</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                                <InputComp 
                                    label='Freight Cost (USD)' 
                                    name='freightCost' 
                                    type='number'
                                    placeholder='0.00' 
                                    step="0.01"
                                />
                            </div>
                        </div>
                    </form>
                </FormProvider>
            </CardComp>
        </div>
    )
}