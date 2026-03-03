import SidebarLayout from "@/layout/Sidebar";
import { Toaster } from "@/shared/components/ui/sonner"

function AppLayout() {
  return (
      <>
        <Toaster position="top-right" />
        <SidebarLayout />
      </>
  );
}

export default AppLayout;