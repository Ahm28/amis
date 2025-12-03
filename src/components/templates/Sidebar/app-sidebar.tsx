"use client"

import * as React from "react"
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

import { NavMain } from "./nav-main"
import { TeamSwitcher } from "./team-switcher"
import { NavProjects } from "./nav-projects"
import { NavUser } from "./nav-user"
import { NavGroup } from "./nav-group"

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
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
        <TeamSwitcher teams={data.teams} />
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
