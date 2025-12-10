import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { RenderTableHeader } from "./TableHeader";
import { Loader2 } from "lucide-react";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";
import { TableCompProps } from "@/types/table/interface";



export function TableComp<T extends { id: string | number }>({
    headers,
    isLoading = false,
    items = [],
    caption,
    emptyMessage = "No data available",
    loadingMessage = "Loading...",
    onRowClick,
    rowClassName,
    sortKey,
    sortDirection,
    onSort,
    currentPage = 1,
    totalPages = 1,
    onPageChange,
    showPagination = false,
}: TableCompProps<T>) {
    const columnsCount = headers.length;

    const renderPaginationItems = () => {
        const items = [];
        const maxVisible = 5;

        if (totalPages <= maxVisible) {
            // Show all pages
            for (let i = 1; i <= totalPages; i++) {
                items.push(
                    <PaginationItem key={i}>
                        <PaginationLink
                            onClick={() => onPageChange?.(i)}
                            isActive={currentPage === i}
                        >
                            {i}
                        </PaginationLink>
                    </PaginationItem>
                );
            }
        } else {
            // Show first page
            items.push(
                <PaginationItem key={1}>
                    <PaginationLink
                        onClick={() => onPageChange?.(1)}
                        isActive={currentPage === 1}
                    >
                        1
                    </PaginationLink>
                </PaginationItem>
            );

            // Show ellipsis if needed
            if (currentPage > 3) {
                items.push(
                    <PaginationItem key="ellipsis-1">
                        <PaginationEllipsis />
                    </PaginationItem>
                );
            }

            // Show current page and neighbors
            const start = Math.max(2, currentPage - 1);
            const end = Math.min(totalPages - 1, currentPage + 1);

            for (let i = start; i <= end; i++) {
                items.push(
                    <PaginationItem key={i}>
                        <PaginationLink
                            onClick={() => onPageChange?.(i)}
                            isActive={currentPage === i}
                        >
                            {i}
                        </PaginationLink>
                    </PaginationItem>
                );
            }

            // Show ellipsis if needed
            if (currentPage < totalPages - 2) {
                items.push(
                    <PaginationItem key="ellipsis-2">
                        <PaginationEllipsis />
                    </PaginationItem>
                );
            }

            // Show last page
            items.push(
                <PaginationItem key={totalPages}>
                    <PaginationLink
                        onClick={() => onPageChange?.(totalPages)}
                        isActive={currentPage === totalPages}
                    >
                        {totalPages}
                    </PaginationLink>
                </PaginationItem>
            );
        }

        return items;
    };

    return (
        <div className="space-y-4">
            <Table>
                {caption && <TableCaption>{caption}</TableCaption>}

                <TableHeader>
                    <RenderTableHeader
                        headers={headers}
                        sortKey={sortKey}
                        sortDirection={sortDirection}
                        onSort={onSort}
                    />
                </TableHeader>

                <TableBody>
                    {isLoading ? (
                        <TableRow>
                            <TableCell colSpan={columnsCount} className="h-24 text-center">
                                <div className="flex items-center justify-center gap-2">
                                    <Loader2 className="size-4 animate-spin" />
                                    <p className="text-muted-foreground">{loadingMessage}</p>
                                </div>
                            </TableCell>
                        </TableRow>
                    ) : items.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={columnsCount} className="h-24 text-center">
                                <p className="text-muted-foreground">{emptyMessage}</p>
                            </TableCell>
                        </TableRow>
                    ) : (
                        items.map((item, index) => (
                            <TableRow
                                key={item.id}
                                onClick={() => onRowClick?.(item, index)}
                                className={`
                                    ${onRowClick ? "cursor-pointer" : ""}
                                    ${rowClassName ? rowClassName(item, index) : ""}
                                `}
                            >
                                {headers.map((header) => (
                                    <TableCell
                                        key={`${item.id}-${header.key}`}
                                        className={header.align ? `text-${header.align}` : ""}
                                    >
                                        {header.render({
                                            item,
                                            header,
                                            index,
                                            key: header.key,
                                        })}
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>

            {showPagination && totalPages > 1 && (
                <Pagination>
                    <PaginationContent>
                        <PaginationItem>
                            <PaginationPrevious
                                onClick={() => onPageChange?.(Math.max(1, currentPage - 1))}
                                className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                            />
                        </PaginationItem>

                        {renderPaginationItems()}

                        <PaginationItem>
                            <PaginationNext
                                onClick={() => onPageChange?.(Math.min(totalPages, currentPage + 1))}
                                className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                            />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
            )}
        </div>
    );
}