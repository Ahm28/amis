/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { BreadcrumbComp } from '@/components/molecules/BreadcrumComp'
import { CardComp } from '@/components/organisms/Card/CardComp'
import InputComp from '@/components/organisms/Input/inputComp'
import { InputSelectComp } from '@/components/organisms/Input/InputSelectComp'
import { TextAreaComp } from '@/components/organisms/Input/TextAreaComp'
import { Button } from '@/components/ui/button'
import { Send, X, Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod"
import { CreateUserAccountSchema } from '@/types/users/validation'
import { getAllTitle } from '@/lib/api/title'
import { useMutation, useQuery } from "@tanstack/react-query"
import { useState } from 'react'
import { postCreateUser } from '@/lib/api/users'
// import { useToast } from '@/hooks/use-toast'

const breadcrumbItems = [
    { name: 'Manage AMIS Account', link: '/user' },
    { name: 'Add AMIS Account', link: '/user/add' }
]

const countryOptions = [
    { label: 'Malaysia', value: 'malaysia' },
    { label: 'Indonesia', value: 'indonesia' },
    { label: 'Singapore', value: 'singapore' },
    { label: 'Thailand', value: 'thailand' },
]

export default function AddUsers() {
    const router = useRouter()
    // const { toast } = useToast()
    const [titleOptions, setTitleOptions] = useState<{ value: string; label: string }[]>([])

    const methods = useForm({
        resolver: zodResolver(CreateUserAccountSchema),
        defaultValues: {
            fullname: '',
            englishName: '',
            title: '',
            country: '',
            remarks: '',
            email: '',
            phone: '',
            whatsapp: '',
            zalo: '',
            wechat: '',
        }
    })

    const { isLoading: isLoadingTitles } = useQuery({
        queryKey: ['title'],
        queryFn: async () => {
            const res: any = await getAllTitle()
            const { data } = res

            const mapData = data.map((item: { id: string; title: string }) => ({
                value: item.id,
                label: item.title
            }))

            setTitleOptions(mapData)
            return mapData
        },
        staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    })

    const createUsers = useMutation({
        mutationFn: async (data: CreateUserAccountSchema) => {
            return postCreateUser(data)
        },
        onSuccess: () => {
            // toast({
            //     title: "Success",
            //     description: "User account created successfully",
            // })
            router.push('/user')
        },
        onError: (error: any) => {
            // toast({
            //     title: "Error",
            //     description: error?.message || "Failed to create user account",
            //     variant: "destructive",
            // })
        }
    })

    const onSubmit = (data: CreateUserAccountSchema) => {
        createUsers.mutate(data)
    }

    const handleCancel = () => {
        if (methods.formState.isDirty) {
            const confirmed = window.confirm('You have unsaved changes. Are you sure you want to leave?')
            if (!confirmed) return
        }
        router.back()
    }

    const isSubmitting = createUsers.isPending

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-6 space-y-6 sm:space-y-8 lg:space-y-10">
            {/* Breadcrumb */}
            <BreadcrumbComp items={breadcrumbItems} />

            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                <h2 className='text-xl sm:text-2xl font-semibold'>Add AMIS Account</h2>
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
                        disabled={isSubmitting || isLoadingTitles}
                        className="flex-1 sm:flex-none"
                    > 
                        {isSubmitting ? (
                            <>
                                <Loader2 className="mr-2 size-4 animate-spin" />
                                Submitting...
                            </>
                        ) : (
                            <>
                                <Send className="mr-2 size-4" />
                                Submit
                            </>
                        )}
                    </Button>
                </div>
            </div>

            {/* Form Section */}
            <CardComp label='General Information'>
                <FormProvider {...methods}>
                    <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-6">
                        {/* Personal Information */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-medium text-muted-foreground">Personal Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                                <InputComp 
                                    label='Fullname' 
                                    name='fullname' 
                                    placeholder='John Doe' 
                                    required 
                                />
                                <InputComp 
                                    label='English Name' 
                                    name='englishName' 
                                    placeholder='John' 
                                    required 
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                                <InputSelectComp 
                                    label='Title' 
                                    name='title' 
                                    placeholder='Select a title' 
                                    required 
                                    items={titleOptions}
                                    disabled={isLoadingTitles}
                                />
                                <InputSelectComp 
                                    label='Country' 
                                    name='country' 
                                    placeholder='Select a country' 
                                    required 
                                    items={countryOptions}
                                />
                            </div>

                            <div className="grid grid-cols-1">
                                <TextAreaComp 
                                    label='Remarks' 
                                    name='remarks' 
                                    placeholder='Enter any additional remarks...' 
                                    required 
                                />
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="border-t" />

                        {/* Contact Information */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-medium text-muted-foreground">Contact Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                                <InputComp 
                                    label='Email' 
                                    name='email' 
                                    type='email'
                                    placeholder='johndoe@example.com' 
                                    required 
                                />
                                <InputComp 
                                    label='Phone Number' 
                                    name='phone' 
                                    type='tel'
                                    placeholder='+60 12-345 6789' 
                                    required 
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                                <InputComp 
                                    label='WhatsApp Number' 
                                    name='whatsapp' 
                                    type='tel'
                                    placeholder='+60 12-345 6789' 
                                    required 
                                />
                                <InputComp 
                                    label='Zalo' 
                                    name='zalo' 
                                    placeholder='Enter your Zalo ID (Optional)' 
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                                <InputComp 
                                    label='WeChat' 
                                    name='wechat' 
                                    placeholder='Enter your WeChat ID (Optional)' 
                                />
                            </div>
                        </div>

                        {/* Mobile Submit Button - Only visible on small screens */}
                        <div className="sm:hidden pt-4 border-t">
                            <div className="flex gap-2">
                                <Button 
                                    type="button"
                                    variant='outline' 
                                    onClick={handleCancel}
                                    disabled={isSubmitting}
                                    className="flex-1"
                                >
                                    <X className="mr-2 size-4" />
                                    Cancel
                                </Button>
                                <Button 
                                    type="submit"
                                    disabled={isSubmitting || isLoadingTitles}
                                    className="flex-1"
                                > 
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="mr-2 size-4 animate-spin" />
                                            Submitting
                                        </>
                                    ) : (
                                        <>
                                            <Send className="mr-2 size-4" />
                                            Submit
                                        </>
                                    )}
                                </Button>
                            </div>
                        </div>
                    </form>
                </FormProvider>
            </CardComp>
        </div>
    )
}