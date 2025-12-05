import Link from "next/link"

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { House } from "lucide-react"
import React from "react";

interface BreadcrumbItemType {
  link: string;
  name: string;
}

interface BreadcrumbCompProps {
  items: BreadcrumbItemType[];
  className?: string;
  separator?: React.ReactNode;
}

export function BreadcrumbComp ({
  items, 
  className = "",
  separator = <BreadcrumbSeparator aria-hidden="true" />
}: BreadcrumbCompProps) {

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="/">
              <House size={18} />
            </Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        
        {items.length > 4 ? (
          <>
            {/* Dropdown menu for hidden items */}
            <BreadcrumbItem>
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1">
                  <BreadcrumbEllipsis className="size-4" />
                  <span className="sr-only">Show more breadcrumbs</span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  {items.slice(0, -2).map((item, index) => (
                    <DropdownMenuItem key={`dropdown-${index}`} asChild>
                      <Link href={item.link}>{item.name}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            
            {/* Show last 2 items */}
            {items.slice(-2).map((item, index) => {
              const isLast = index === 1;
              const actualIndex = items.length - 2 + index;
              
              return (
                <React.Fragment key={`breadcrumb-${actualIndex}`}>
                  <BreadcrumbItem>
                    {isLast ? (
                      <BreadcrumbPage aria-current="page">
                        {item.name}
                      </BreadcrumbPage>
                    ) : (
                      <BreadcrumbLink 
                        className="text-font-secondary hover:text-secondary-500 transition-colors duration-200" 
                        href={item.link}
                        aria-label={`Navigate to ${item.name}`}
                      >
                        {item.name}
                      </BreadcrumbLink>
                    )}
                  </BreadcrumbItem>
                  {!isLast && <BreadcrumbSeparator />}
                </React.Fragment>
              );
            })}
          </>
        ) : (
          /* Show all items if 4 or fewer */
          items.map((item, index) => {
            const isLast = index === items.length - 1;
            
            return (
              <React.Fragment key={`breadcrumb-${index}`}>
                <BreadcrumbItem>
                  {isLast ? (
                    <BreadcrumbPage aria-current="page">
                      {item.name}
                    </BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink 
                      className="text-font-secondary hover:text-secondary-500 transition-colors duration-200" 
                      href={item.link}
                      aria-label={`Navigate to ${item.name}`}
                    >
                      {item.name}
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                {!isLast && <BreadcrumbSeparator />}
              </React.Fragment>
            );
          })
        )}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
