/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { BreadcrumbComp } from '@/components/molecules/BreadcrumComp'
import { CardComp } from '@/components/organisms/Card/CardComp'
import InputComp from '@/components/organisms/Input/inputComp'
import { InputSelectComp } from '@/components/organisms/Input/InputSelectComp'
import { TextAreaComp } from '@/components/organisms/Input/TextAreaComp'
import { Button } from '@/components/ui/button'
import { Send, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod";
import { CreateUserAccountSchema } from '@/types/users/validation'
import { getAllTitle } from '@/lib/api/title'
import { useMutation, useQuery } from "@tanstack/react-query";
import { useState } from 'react'
import { postCreateUser } from '@/lib/api/users'

const breadcrumbItems = [
    { name: 'Manage AMIS Account', link: '/user' },
    { name: 'Add AMIS Account', link: '/user/add' }
]

export default function AddFactories() {
    const router = useRouter();

    const [titleOptions, setTitleOptions] = useState([]);

    const methods = useForm({
        resolver: zodResolver(CreateUserAccountSchema)
    });

    const { isLoading } = useQuery({
        queryKey: ['title'],
        queryFn: () => getAllTitle().then((res: any) => {
            const { data } = res

            const mapData = data.map((item: { id: string; title: string; }) => ({
                value: item.id,
                label: item.title
            }))

            setTitleOptions(mapData)
        }),
    })

    const createUsers = useMutation({
        mutationFn: async (data: CreateUserAccountSchema) => {
            return postCreateUser(data)
        },
        onSuccess: () => {
            router.push('/user')
        }
    })

    const onSubmit = () => {
        const data = methods.getValues();

        createUsers.mutate(data)
    }

    console.log('error', methods.formState.errors)

    return (
        <div className="px-4 space-y-10">
            <BreadcrumbComp items={breadcrumbItems} />
            <div className="flex flex-col justify-center gap-6">
                <div className="flex justify-between items-center">
                    <h2 className='text-2xl'> Add AMIS Account</h2>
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
                                    items={titleOptions}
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
                                <InputComp label='Email' name='email' placeholder='JohnDoe@mail.com' required />
                                <InputComp label='Phone Number' name='phone' placeholder='Enter your phone number' required />
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <InputComp label='Whatsapp Number' name='whatsapp' placeholder='Enter your whatsapp number' required />
                                <InputComp label='Zalo (Optional)' name='zalo' placeholder='Enter your Zalo' />
                            </div>
                            <div className="grid">
                                <InputComp label='Wechat' name='wechat' placeholder='Enter your Wechat' />
                            </div>
                        </div>
                    </FormProvider>
                </CardComp>
            </div>
        </div>
    )
}
