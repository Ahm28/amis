'use client'
import { BreadcrumbComp } from '@/components/molecules/BreadcrumComp'
import { CardComp } from '@/components/organisms/Card/CardComp'
import InputComp from '@/components/organisms/Input/inputComp'
import { InputSelectComp } from '@/components/organisms/Input/InputSelectComp'
import { TextAreaComp } from '@/components/organisms/Input/TextAreaComp'
import { Button } from '@/components/ui/button'
import { Trash2, ArrowLeft } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'
import { FormProvider, useForm, useFieldArray } from 'react-hook-form'
import { Separator } from '@/components/ui/separator'
import { RadioGroupComp } from '@/components/molecules/RadioGroupComp'
import { getDetailMills } from '@/lib/api/database'
import { DetailMillsInterface } from '@/types/Database/interface'
import { useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'

const breadcrumbItems = [
    { name: 'Manage Mills', link: '/database/mills' },
    { name: 'Detail', link: '/database/mills/add' }
]

const continentOptions = [
    { label: 'Asia', value: 'asia' },
    { label: 'Europe', value: 'europe' },
    { label: 'North America', value: 'north_america' },
    { label: 'South America', value: 'south_america' },
    { label: 'Africa', value: 'africa' },
    { label: 'Oceania', value: 'oceania' },
]

export default function DetailMills() {
    const router = useRouter()
    const pathName = usePathname()

    const id = pathName.split('/').pop() || ''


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

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-6 space-y-6 sm:space-y-8 lg:space-y-10">
            {/* Breadcrumb */}
            <BreadcrumbComp items={breadcrumbItems} />

            {/* Header Section */}
            <div className="space-y-2">
                <h2 className='text-xl sm:text-2xl font-semibold'>Detail</h2>
                <div className="flex items-center gap-2 text-sm text-primary" onClick={() => router.back()}>
                    <ArrowLeft size={18} /> Back
                </div>
            </div>

            {/* Form Section */}
            <CardComp label='General Information'>
                <FormProvider {...methods}>
                    <form className="space-y-6">
                        {/* Mills Information */}
                        <div className="space-y-4">
                            <RadioGroupComp 
                                name='warehosue'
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
                                isViewOnly={true}
                            />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                                <InputComp 
                                    label='Mills Name' 
                                    name='millsName' 
                                    placeholder='Enter mills name' 
                                    required 
                                    isViewOnly
                                />
                                <InputComp 
                                    label='Abbreviation' 
                                    name='abbreviation' 
                                    placeholder='e.g., ABC Mills' 
                                    required 
                                    isViewOnly
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                                <InputComp 
                                    label='Office Phone No' 
                                    name='officePhone' 
                                    type='tel'
                                    placeholder='+60 12-345 6789' 
                                    required 
                                    isViewOnly
                                />
                                <InputSelectComp 
                                    label='Continent' 
                                    name='continent' 
                                    placeholder='Select a continent' 
                                    required 
                                    items={continentOptions}
                                    isViewOnly
                                />
                            </div>

                            <div className="grid grid-cols-1">
                                <TextAreaComp 
                                    label='Address' 
                                    name='address' 
                                    placeholder='Enter complete address...' 
                                    required 
                                    isViewOnly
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
                                            isViewOnly
                                        />
                                        <InputComp 
                                            label='Phone Number' 
                                            name={`contactPersons.${index}.phone`} 
                                            type='tel'
                                            placeholder='+60 12-345 6789' 
                                            required 
                                            isViewOnly
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                                        <InputComp 
                                            label='Email' 
                                            name={`contactPersons.${index}.email`} 
                                            type='email'
                                            placeholder='johndoe@example.com' 
                                            required 
                                            isViewOnly
                                        />
                                        <InputComp 
                                            label='WhatsApp Number' 
                                            name={`contactPersons.${index}.whatsapp`} 
                                            type='tel'
                                            placeholder='+60 12-345 6789' 
                                            required 
                                            isViewOnly
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                                        <InputComp 
                                            label='Zalo' 
                                            name={`contactPersons.${index}.zalo`} 
                                            placeholder='Enter Zalo ID (Optional)' 
                                            isViewOnly
                                        />
                                        <InputComp 
                                            label='WeChat' 
                                            name={`contactPersons.${index}.wechat`} 
                                            placeholder='Enter WeChat ID (Optional)' 
                                            isViewOnly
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
                                    isViewOnly
                                />
                            </div>
                        </div>
                    </form>
                </FormProvider>
            </CardComp>
        </div>
    )
}