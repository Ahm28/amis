"use client"

import {
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import Image from "next/image"

export function TeamSwitcher() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center min-w-[40px] group-data-[collapsible=icon]:mx-auto">
            <Image 
              src='./AMIS_LOGO.svg'
              width={40}
              height={40}
              alt="Logo AMiS"
            />
          </div>
          <div className="grid flex-1 text-left leading-tight group-data-[collapsible=icon]:hidden ml-2">
            <h1 className="truncate font-semibold text-4xl">AMIS</h1>
          </div>
        </div>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
