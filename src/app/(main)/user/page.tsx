'use client'

import { BreadcrumbComp } from '@/components/molecules/BreadcrumComp'
import { CardComp } from '@/components/organisms/Card/CardComp'
import { TableComp } from '@/components/organisms/Table/TableComp'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { getAllUsers } from '@/lib/api/users'
import { TableHeaderItem } from '@/types/table/interface'
import { UserInterface } from '@/types/users/interface'
import { useQuery } from '@tanstack/react-query'
import { MoreHorizontal, Pencil, Plus, Trash2} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const breadcrumbItems = [
    { name: 'Manage AMIS Account', link: '/user' },
]

export default function Users() {

    const [sortKey, setSortKey] = useState<string>();
    const [sortDirection, setSortDirection] = useState<"asc" | "desc" | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const router = useRouter();

    const { data, isLoading } = useQuery({
        queryKey: ['users'],
        queryFn: () => getAllUsers().then((res: { data: { data: UserInterface[]; }; }) => res.data.data),
    })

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
    const headers: TableHeaderItem<UserInterface>[] = [
        {
            key: 'no',
            label: "No",
            sortable: false,
            render: ({ index }) => <span className="font-medium">
                {(currentPage - 1) * itemsPerPage + index + 1}
            </span>,
        },
        {
            key: "fulname",
            label: "Name",
            sortable: true,
            render: ({ item }) => <span className="font-medium">{item.fullname}</span>,
        },
        {
            key: "englishName",
            label: "English Name",
            sortable: true,
            render: ({ item }) => <span className="text-muted-foreground">{item.englishName}</span>,
        },
        {
            key: "title",
            label: "Title",
            sortable: true,
            render: ({ item }) => <span className="text-muted-foreground">{item.title.title}</span>,
        },
        {
            key: "country",
            label: "Location",
            sortable: true,
            render: ({ item }) => <span className="text-muted-foreground">{item.country}</span>,
        },
        {
            key: "email",
            label: "Email",
            sortable: true,
            render: ({ item }) => <span className="text-muted-foreground">{item.email}</span>,
        },
        {
            key: "whatsapp",
            label: "Whatsapp Number",
            sortable: true,
            render: ({ item }) => <span className="text-muted-foreground">{item.email}</span>,
        },
        {
            key: "password",
            label: "Password",
            sortable: true,
            render: () => <span className="text-muted-foreground">*******</span>,
        },
        {
            key: "actions",
            label: "Actions",
            align: "right",
            width: "80px",
            render: () => (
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
                    <h2 className='text-2xl'>AMIS Account</h2>
                    <div className="flex gap-2">
                        <Button onClick={() => router.push("/user/add")} className='cursor-pointer'> 
                            <Plus />
                            Add AMIS Account 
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
                        // onRowClick={(user) => console.log("Clicked:", user.name)}
                        // rowClassName={(user) => (user.status === "inactive" ? "opacity-60" : "")}
                    />
                </CardComp>

            </div>
        </div>
    )
}
