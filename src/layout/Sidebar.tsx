import { SidebarProvider } from "@/shared/components/ui/sidebar"
import { AppSidebar } from "@/layout/component/app-sidebar";
import TopBar from "./Topbar";
import { Outlet } from "@tanstack/react-router"
import {
  SidebarInset,
} from '@/shared/components/ui/sidebar';

function SidebarLayout() {
  return (
     <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <TopBar />
          <Outlet />
        </SidebarInset>
     </SidebarProvider>
  );
}

export default SidebarLayout;