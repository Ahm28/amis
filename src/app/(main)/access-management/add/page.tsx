'use client'

import { BreadcrumbComp } from '@/components/molecules/BreadcrumComp'
import { CardComp } from '@/components/organisms/Card/CardComp'
import InputComp from '@/components/organisms/Input/inputComp'
import { TextAreaComp } from '@/components/organisms/Input/TextAreaComp'
import { Button } from '@/components/ui/button'
import { postCreateTitle } from '@/lib/api/title'
import { CreateTitleSchema } from '@/types/AccessManagement/validation'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { Send, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { FormProvider, useForm } from 'react-hook-form'

const breadcrumbItems = [
    { name: 'Access Management', link: '/access-management' },
    { name: 'Create Access', link: '/access-management/add' }
]

export default function CreateAccess() {
    const router = useRouter();

    const methods = useForm({
        resolver: zodResolver(CreateTitleSchema)
    });

    const createTitle = useMutation({
        mutationFn: async (data: CreateTitleSchema) => {
            return postCreateTitle(data)
        },
        onSuccess: () => {
            router.push('/access-management')
        }
    })

    const onSubmit = () => {
        const data = methods.getValues();

        createTitle.mutate(data)
    }

    return (
        <div className="px-4 space-y-10">
            <BreadcrumbComp items={breadcrumbItems} />
            <div className="flex flex-col justify-center gap-6">
                <div className="flex justify-between items-center">
                    <h2 className='text-2xl'> Create Access</h2>
                    <div className="flex gap-2">
                        <Button variant='outline' onClick={() => router.back()} >
                            <X />
                            Cancel
                        </Button>
                        <Button onClick={methods.handleSubmit(onSubmit)}> 
                            <Send />
                            Submit 
                        </Button>
                    </div>
                </div>

                <CardComp label='General Information'>
                    <FormProvider {...methods} >
                        <div className="flex flex-col gap-6">
                            <div className="grid">
                                <InputComp label='Title' name='title' placeholder='CEO' required />
                            </div>
                            <div className="grid">
                                <TextAreaComp label='Description' name='description' placeholder='Chief Executive Officer' required />
                            </div>
                        </div>
                    </FormProvider>
                </CardComp>
            </div>
        </div>
    )
}
