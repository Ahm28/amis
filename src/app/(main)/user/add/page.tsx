'use client'

import { BreadcrumbComp } from '@/components/molecules/BreadcrumComp'
import { CardComp } from '@/components/organisms/Card/CardComp'
import InputComp from '@/components/organisms/Input/inputComp'
import { InputSelectComp } from '@/components/organisms/Input/InputSelectComp'
import { TextAreaComp } from '@/components/organisms/Input/TextAreaComp'
import { Button } from '@/components/ui/button'
import { Send, X } from 'lucide-react'
import { FormProvider, useForm } from 'react-hook-form'

const breadcrumbItems = [
    { name: 'Manage AMIS Account', link: '/user' },
    { name: 'Add AMIS Account', link: '/user/add' }
]

export default function AddUsers() {

    const methods = useForm({});

    return (
        <div className="px-4 space-y-10">
            <BreadcrumbComp items={breadcrumbItems} />
            <div className="flex flex-col justify-center gap-6">
                <div className="flex justify-between items-center">
                    <h2 className='text-2xl'> Add AMIS Account</h2>
                    <div className="flex gap-2">
                        <Button variant='outline'>
                            <X />
                            Cancel
                        </Button>
                        <Button> 
                            <Send />
                            Submit 
                        </Button>
                    </div>
                </div>

                <CardComp label='General Information'>
                    <FormProvider {...methods} >
                        <div className="flex flex-col gap-6">
                            <div className="grid grid-cols-2 gap-2">
                                <InputComp label='Fullname' name='fullname' placeholder='John Doe' required />
                                <InputComp label='English Name' name='englishName' placeholder='John' required />
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <InputSelectComp 
                                    label='Title' 
                                    name='title' 
                                    placeholder='John' 
                                    required 
                                    items={[
                                        {
                                            label: 'Mr',
                                            value: 'mr'
                                        },
                                        {
                                            label: 'Mrs',
                                            value: 'mrs'
                                        }
                                    ]}
                                />
                                <InputSelectComp 
                                    label='Country' 
                                    name='country' 
                                    placeholder='John' 
                                    required 
                                    items={[
                                        {
                                            label: 'Malaysia',
                                            value: 'malaysia'
                                        },
                                        {
                                            label: 'Indonesia',
                                            value: 'indonesia'
                                        }
                                    ]}
                                />
                            </div>
                            <div className="grid">
                                <TextAreaComp label='Remarks' name='remarks' placeholder='John' required />
                            </div>
                            <hr />
                            <div className="grid grid-cols-2 gap-2">
                                <InputComp label='Fullname' name='fullname' placeholder='John Doe' required />
                                <InputComp label='English Name' name='englishName' placeholder='John' required />
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <InputComp label='Title' name='title' placeholder='John Doe' required />
                                <InputComp label='Country' name='country' placeholder='John' required />
                            </div>
                        </div>
                    </FormProvider>
                </CardComp>
            </div>
        </div>
    )
}
