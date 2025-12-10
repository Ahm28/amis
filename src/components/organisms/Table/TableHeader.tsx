/* eslint-disable @typescript-eslint/no-explicit-any */
import { TableHead, TableRow } from "@/components/ui/table";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RenderTableHeaderProps } from "@/types/table/interface";


export function RenderTableHeader({
    headers,
    sortKey,
    sortDirection,
    onSort,
}: RenderTableHeaderProps) {
    const handleSort = (key: string, sortable?: boolean) => {
        if (sortable && onSort) {
            onSort(key);
        }
    };

    const getSortIcon = (key: string, sortable?: boolean) => {
        if (!sortable) return null;

        if (sortKey === key) {
            return sortDirection === "asc" ? (
                <ArrowUp className="ml-2 size-4" />
            ) : (
                <ArrowDown className="ml-2 size-4" />
            );
        }

        return <ArrowUpDown className="ml-2 size-4 opacity-50" />;
    };

    const getAlignmentClass = (align?: string) => {
        switch (align) {
            case "center":
                return "text-center";
            case "right":
                return "text-right";
            default:
                return "text-left";
        }
    };

    return (
        <TableRow>
            {headers?.map((header) => (
                <TableHead
                    key={header.key}
                    className={`${header.className || ""} ${getAlignmentClass(header.align)}`}
                    style={{ width: header.width }}
                >
                    {header.sortable ? (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="-ml-3 h-8 data-[state=open]:bg-accent"
                            onClick={() => handleSort(header.key, header.sortable)}
                        >
                            <span>{header.label}</span>
                            {getSortIcon(header.key, header.sortable)}
                        </Button>
                    ) : (
                        <span>{header.label}</span>
                    )}
                </TableHead>
            ))}
        </TableRow>
    );
}