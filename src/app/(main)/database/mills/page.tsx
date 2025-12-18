'use client'

import { BreadcrumbComp } from '@/components/molecules/BreadcrumComp'
import { DeleteConfirmDialog } from '@/components/molecules/ConfirmDialogVariants'
import { CardComp } from '@/components/organisms/Card/CardComp'
import { TableComp } from '@/components/organisms/Table/TableComp'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { useConfirmDialog } from '@/hooks/useConfirmDialog'
import { deleteMills, getAllMills } from '@/lib/api/database'
import { MillsInterface } from '@/types/Database/interface'
import { TableHeaderItem } from '@/types/table/interface'
import { useMutation, useQuery } from '@tanstack/react-query'
import { Eye, MoreHorizontal, Pencil, Plus, Trash2} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const breadcrumbItems = [
    { name: 'Manage Mills', link: '/database/mills' },
]

export default function Users() {
    const { isOpen, isLoading: isConfirmLoading, openDialog, closeDialog, setLoading } = useConfirmDialog()
    const [sortKey, setSortKey] = useState<string>();
    const [sortDirection, setSortDirection] = useState<"asc" | "desc" | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [milssDataTemp, setMilssDataTemp] = useState({
        name: '',
        id: ''
    })
    const itemsPerPage = 5;

    const router = useRouter();

    const { data, isLoading, refetch } = useQuery({
        queryKey: ['get-all-mills'],
        queryFn: () => getAllMills().then((res: { data: { data: MillsInterface[]; }; }) => res.data.data),
    })

    const deleteMutation = useMutation({
        mutationFn: (id: string) => deleteMills(id),
        onSuccess: () => {
            closeDialog()
            refetch()
        },
        onError: () => {
            setLoading(false)
        }
    });

    // Handle sorting
    const handleSort = (key: string) => {
        if (sortKey === key) {
            setSortDirection(
                sortDirection === "asc" ? "desc" : sortDirection === "desc" ? null : "asc"
            );
            if (sortDirection === "desc") {
                setSortKey(undefined);
            }
        } else {
            setSortKey(key);
            setSortDirection("asc");
        }
    };

    // // Sort and paginate data
    // const sortedAndPaginatedData = useMemo(() => {
    //     const sorted = [...sampleUsers];

    //     // Apply sorting
    //     if (sortKey && sortDirection) {
    //         sorted.sort((a, b) => {
    //             const aValue = a[sortKey as keyof User];
    //             const bValue = b[sortKey as keyof User];

    //             if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
    //             if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
    //             return 0;
    //         });
    //     }

    //     // Apply pagination
    //     const startIndex = (currentPage - 1) * itemsPerPage;
    //     const endIndex = startIndex + itemsPerPage;

    //     return sorted.slice(startIndex, endIndex);
    // }, [sortKey, sortDirection, currentPage]);

    // const totalPages = Math.ceil(sampleUsers.length / itemsPerPage);

    // Define table headers
    const headers: TableHeaderItem<MillsInterface>[] = [
        {
            key: 'no',
            label: "No",
            sortable: false,
            render: ({ index }) => <span className="font-medium">
                {(currentPage - 1) * itemsPerPage + index + 1}
            </span>,
        },
        {
            key: "code",
            label: "Code ",
            sortable: true,
            render: ({ index }) => <span className="text-muted-foreground">
                300{(currentPage - 1) * itemsPerPage + index + 1}
            </span>,
        },
        {
            key: "abbrevation",
            label: "ABV",
            sortable: true,
            render: ({ item }) => <span className="text-muted-foreground">{item.abbrevation}</span>,
        },
        {
            key: "title",
            label: "Name",
            sortable: true,
            render: ({ item }) => <span className="text-muted-foreground">{item.millsName}</span>,
        },
        {
            key: "country",
            label: "Type Mills",
            sortable: true,
            render: ({ item }) => <span className="text-muted-foreground">{item.warehouse}</span>,
        },
        {
            key: "email",
            label: "Continent",
            sortable: true,
            render: ({ item }) => <span className="text-muted-foreground">{item.continent}</span>,
        },
        {
            key: "whatsapp",
            label: "Office Phone",
            sortable: true,
            render: ({ item }) => <span className="text-muted-foreground">{item.officePhone}</span>,
        },
        {
            key: "password",
            label: "PIC Name",
            sortable: true,
            render: () => <span className="flex px-0.5 py-1 bg-pink-50 text-pink-700 justify-center items-center rounded-lg text-md font-semibold">Jerome Bell</span>,
        },
        {
            key: "actions",
            label: "Actions",
            align: "right",
            width: "80px",
            render: ({ item }) => (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className='cursor-pointer'>
                            <MoreHorizontal className="size-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" >
                        <DropdownMenuItem onClick={() => router.push(`/database/mills/${item.id}`)}>
                            <Eye className="mr-2 size-4" />
                            Detail
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => router.push(`/database/mills/${item.id}/edit`)}>
                            <Pencil className="mr-2 size-4"/>
                            Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                            className="text-destructive" 
                            onClick={() => {
                                openDialog()
                                setMilssDataTemp({
                                    id: item.id,
                                    name: item.millsName
                                })
                            }} 
                        >
                            <Trash2 className="mr-2 size-4" color='red' />
                            Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            ),
        },
    ];

    // handle Delete
    const handleDelete = async () => {
        setLoading(true)
        await deleteMutation.mutateAsync(milssDataTemp.id)
        setLoading(false);
      }

    return (
        <div className="px-4 space-y-10">
            <BreadcrumbComp items={breadcrumbItems} />
            <div className="flex flex-col justify-center gap-6">
                <div className="flex justify-between items-center">
                    <h2 className='text-2xl'>List Mills</h2>
                    <div className="flex gap-2">
                        <Button onClick={() => router.push("/database/mills/add")} className='cursor-pointer'> 
                            <Plus />
                            Add Mills
                        </Button>
                    </div>
                </div>

                <CardComp className='space-y-4'>
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        <Input
                            id="table-search"
                            type="text"
                            placeholder="Search..."
                        />
                        
                    </div>
                    <TableComp 
                        headers={headers}
                        items={data}
                        isLoading={isLoading}
                        caption="A list of all users in the system"
                        emptyMessage="No users found"
                        sortKey={sortKey}
                        sortDirection={sortDirection}
                        onSort={handleSort}
                        currentPage={currentPage}
                        // totalPages={totalPages}
                        onPageChange={setCurrentPage}
                        showPagination={true}
                        // onRowClick={(user) => console.log("Clicked:", user.name)}
                        // rowClassName={(user) => (user.status === "inactive" ? "opacity-60" : "")}
                    />
                </CardComp>

            </div>

            <DeleteConfirmDialog
                open={isOpen}
                onOpenChange={closeDialog}
                onConfirm={handleDelete}
                loading={isConfirmLoading}
                title="Delete Mills?"
                description={
                <div className="space-y-2">
                    <p>Are you sure you want to delete <strong>{milssDataTemp.name}</strong>?</p>
                    <p className="text-sm text-muted-foreground">
                    This will also delete all associated contact persons and cannot be undone.
                    </p>
                </div>
                }
            />
        </div>
    )
}
