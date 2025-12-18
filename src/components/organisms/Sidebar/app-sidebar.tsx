"use client"

import * as React from "react"
import {
  Database,
  Factory,
  FileCog,
  FileText,
  IdCard,
  SquareTerminal,
  Truck,
  User,
  UserRoundCog,
  Users,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

import { TeamSwitcher } from "./team-switcher"
import { NavUser } from "./nav-user"
import { NavGroup } from "./nav-group"

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  }
}

const dataNavGroup = [
  {
    nameGroup: 'Dashboard',
    items: [
      {
        name: 'Proto',
        url: '#',
        icon: SquareTerminal
      },
      {
        name: 'Salesman Sample',
        url: '#',
        icon: SquareTerminal
      },
      {
        name: 'Arvenco Collection',
        url: '#',
        icon: SquareTerminal
      },
      {
        name: 'Bulk Order',
        url: '#',
        icon: SquareTerminal
      },

    ]
  },
  {
    nameGroup: 'Sales Order',
    items: [
      {
        name: 'Proto',
        url: '#',
        icon: SquareTerminal
      },
      {
        name: 'Salesman Sample',
        url: '#',
        icon: SquareTerminal
      },
    ]
  },
  {
    nameGroup: 'Purchase Request',
    items: [
      {
        name: 'Proto',
        url: '#',
        icon: SquareTerminal
      },
      {
        name: 'Salesman Sample',
        url: '#',
        icon: SquareTerminal
      },
    ]
  },
  {
    nameGroup: 'Purchase Placement',
    items: [
      {
        name: 'Proto',
        url: '#',
        icon: SquareTerminal
      },
      {
        name: 'Salesman Sample',
        url: '#',
        icon: SquareTerminal
      },
    ]
  },
  {
    nameGroup: 'Purchase Order',
    items: [
      {
        name: 'Proto',
        url: '#',
        icon: SquareTerminal
      },
      {
        name: 'Salesman Sample',
        url: '#',
        icon: SquareTerminal
      },
    ]
  },
  {
    nameGroup: 'Costing',
    items: [
      {
        name: 'Proto',
        url: '#',
        icon: SquareTerminal
      },
      {
        name: 'Salesman Sample',
        url: '#',
        icon: SquareTerminal
      },
    ]
  },
  {
    nameGroup: 'Tests & Inspection',
    items: [
      {
        name: 'Proto',
        url: '#',
        icon: SquareTerminal
      },
      {
        name: 'Salesman Sample',
        url: '#',
        icon: SquareTerminal
      },
    ]
  },
  {
    nameGroup: 'Databases',
    items: [
      {
        name: 'Factories',
        url: '/factories',
        icon: Truck
      },
      {
        name: 'Articles',
        url: '/access-management',
        icon: Database
      },
      {
        name: 'Mills',
        url: '/database/mills',
        icon: Factory
      },
      {
        name: 'Suppliers',
        url: '#',
        icon: FileText
      },
      {
        name: 'Costumers',
        url: '#',
        icon: User
      },
    ]
  },
  {
    nameGroup: 'Setup',
    items: [
      {
        name: 'AMIS Account',
        url: '/user',
        icon: IdCard
      },
      {
        name: 'Access Management',
        url: '/access-management',
        icon: UserRoundCog
      },
      {
        name: 'Team Setup',
        url: '#',
        icon: Users
      },
      {
        name: 'Cost Setup',
        url: '#',
        icon: FileCog
      },
    ]
  },
  {
    nameGroup: 'Warehouse',
    items: [
      {
        name: 'Proto',
        url: '#',
        icon: SquareTerminal
      },
      {
        name: 'Salesman Sample',
        url: '#',
        icon: SquareTerminal
      },
    ]
  },
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher/>
      </SidebarHeader>
      <SidebarContent>
        {
          dataNavGroup.map((item) => (
            <NavGroup key={item.nameGroup} nameGroup={item.nameGroup} items={item.items} />
          ))
        }
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
