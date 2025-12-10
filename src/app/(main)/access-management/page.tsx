'use client'

import { BreadcrumbComp } from '@/components/molecules/BreadcrumComp'
import { CardComp } from '@/components/organisms/Card/CardComp'
import { TableComp } from '@/components/organisms/Table/TableComp'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { getAllTitle } from '@/lib/api/title'
import { TitleInterface } from '@/types/AccessManagement/interface'
import { TableHeaderItem } from '@/types/table/interface'
import { useQuery } from '@tanstack/react-query'
import { MoreHorizontal, Pencil, Plus, Trash2} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'

const breadcrumbItems = [
    { name: 'Access Management', link: '/user' },
]

export default function AccessManagement() {

    const [sortKey, setSortKey] = useState<string>();
    const [sortDirection, setSortDirection] = useState<"asc" | "desc" | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const router = useRouter();

    const { data, isLoading } = useQuery<TitleInterface[]>({
        queryKey: ['access'],
        queryFn: async () => {
            const res = await getAllTitle();

            console.log('res', res)
            // safely extract and type the data
            return (res as { data?: TitleInterface[] })?.data ?? [];
        },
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

    // Define table headers
    const headers: TableHeaderItem[] = [
        {
            key: 'index',
            label: 'No',
            sortable: false,
            render: ({ index }) => <span>{index + 1}</span>,
        },
        {
            key: "title",
            label: "Title",
            sortable: true,
            render: ({ item }) => <span className="font-medium">{item.title}</span>,
        },
        {
            key: "actions",
            label: "Actions",
            align: "right",
            width: "80px",
            render: ({ item }) => (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                            <MoreHorizontal className="size-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                            <Pencil className="mr-2 size-4" />
                            Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                            <Trash2 className="mr-2 size-4" />
                            Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            ),
        },
    ];

    return (
        <div className="px-4 space-y-10">
            <BreadcrumbComp items={breadcrumbItems} />
            <div className="flex flex-col justify-center gap-6">
                <div className="flex justify-between items-center">
                    <h2 className='text-2xl'>Access Management</h2>
                    <div className="flex gap-2">
                        <Button onClick={() => router.push("/access-management/add")} className='cursor-pointer'> 
                            <Plus />
                            Create Access
                        </Button>
                    </div>
                </div>

                <CardComp>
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
                        onRowClick={(user) => console.log("Clicked:", user.name)}
                        rowClassName={(user) => (user.status === "inactive" ? "opacity-60" : "")}
                    />
                </CardComp>

            </div>
        </div>
    )
}
