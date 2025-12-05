'use client'

import { BreadcrumbComp } from '@/components/molecules/BreadcrumComp'
import { CardComp } from '@/components/organisms/Card/CardComp'
import { TableComp } from '@/components/organisms/Table/TableComp'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { TableHeaderItem } from '@/types/table/interface'
import { MoreHorizontal, Pencil, Plus, Trash2} from 'lucide-react'
import { useMemo, useState } from 'react'

const breadcrumbItems = [
    { name: 'Manage AMIS Account', link: '/user' },
]

interface User {
    id: number;
    name: string;
    email: string;
    role: string;
    status: "active" | "inactive" | "pending";
    joinDate: string;
}


const sampleUsers: User[] = [
    { id: 1, name: "John Doe", email: "john@example.com", role: "Admin", status: "active", joinDate: "2024-01-15" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", role: "User", status: "active", joinDate: "2024-02-20" },
    { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "Editor", status: "inactive", joinDate: "2024-03-10" },
    { id: 4, name: "Alice Williams", email: "alice@example.com", role: "User", status: "pending", joinDate: "2024-04-05" },
    { id: 5, name: "Charlie Brown", email: "charlie@example.com", role: "Admin", status: "active", joinDate: "2024-05-12" },
    { id: 6, name: "Diana Prince", email: "diana@example.com", role: "Editor", status: "active", joinDate: "2024-06-18" },
    { id: 7, name: "Ethan Hunt", email: "ethan@example.com", role: "User", status: "inactive", joinDate: "2024-07-22" },
    { id: 8, name: "Fiona Green", email: "fiona@example.com", role: "User", status: "active", joinDate: "2024-08-30" },
    { id: 9, name: "George Miller", email: "george@example.com", role: "Admin", status: "pending", joinDate: "2024-09-14" },
    { id: 10, name: "Hannah Lee", email: "hannah@example.com", role: "Editor", status: "active", joinDate: "2024-10-01" },
    { id: 11, name: "Ian Malcolm", email: "ian@example.com", role: "User", status: "active", joinDate: "2024-10-15" },
    { id: 12, name: "Julia Roberts", email: "julia@example.com", role: "Admin", status: "inactive", joinDate: "2024-11-02" },
];

export default function Users() {

    const [isLoading, setIsLoading] = useState(false);
    const [sortKey, setSortKey] = useState<string>();
    const [sortDirection, setSortDirection] = useState<"asc" | "desc" | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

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

    // Sort and paginate data
    const sortedAndPaginatedData = useMemo(() => {
        const sorted = [...sampleUsers];

        // Apply sorting
        if (sortKey && sortDirection) {
            sorted.sort((a, b) => {
                const aValue = a[sortKey as keyof User];
                const bValue = b[sortKey as keyof User];

                if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
                if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
                return 0;
            });
        }

        // Apply pagination
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;

        return sorted.slice(startIndex, endIndex);
    }, [sortKey, sortDirection, currentPage]);

    const totalPages = Math.ceil(sampleUsers.length / itemsPerPage);

    // Define table headers
    const headers: TableHeaderItem<User>[] = [
        {
            key: "name",
            label: "Name",
            sortable: true,
            render: ({ item }) => <span className="font-medium">{item.name}</span>,
        },
        {
            key: "email",
            label: "Email",
            sortable: true,
            render: ({ item }) => <span className="text-muted-foreground">{item.email}</span>,
        },
        {
            key: "role",
            label: "Role",
            sortable: true,
            align: "center",
            render: ({ item }) => (
                <Badge variant="outline" className="font-normal">
                    {item.role}
                </Badge>
            ),
        },
        {
            key: "status",
            label: "Status",
            sortable: true,
            align: "center",
            render: ({ item }) => {
                const variants = {
                    active: "default",
                    inactive: "secondary",
                    pending: "outline",
                } as const;
                return (
                    <Badge variant={variants[item.status]}>
                        {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                    </Badge>
                );
            },
        },
        {
            key: "joinDate",
            label: "Join Date",
            sortable: true,
            render: ({ item }) => (
                <span className="text-muted-foreground">
                    {new Date(item.joinDate).toLocaleDateString()}
                </span>
            ),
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
                    <h2 className='text-2xl'>AMIS Account</h2>
                    <div className="flex gap-2">
                        <Button> 
                            <Plus />
                            Add AMIS Account 
                        </Button>
                    </div>
                </div>

                <CardComp>
                    <TableComp 
                        headers={headers}
                        items={sortedAndPaginatedData}
                        isLoading={isLoading}
                        caption="A list of all users in the system"
                        emptyMessage="No users found"
                        sortKey={sortKey}
                        sortDirection={sortDirection}
                        onSort={handleSort}
                        currentPage={currentPage}
                        totalPages={totalPages}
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
