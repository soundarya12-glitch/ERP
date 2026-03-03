import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/shared/components/ui/breadcrumb'
import { Separator } from '@/shared/components/ui/separator';
import {
  SidebarTrigger,
} from '@/shared/components/ui/sidebar';
import React from "react";
import { useMatches, Link } from "@tanstack/react-router"

function TopBar() {
  const matches = useMatches()

  // Extract breadcrumb data from route staticData (with type assertion)
  const breadcrumbs = matches
    .filter((m) => (m.staticData as { breadcrumb?: string })?.breadcrumb)
    .map((m) => ({
      label: (m.staticData as { breadcrumb?: string }).breadcrumb!,
      href: m.pathname,
    }));
  
  return (
      <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <Breadcrumb>
              <BreadcrumbList>
                {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1

            return (
              <React.Fragment key={crumb.href}>
                <BreadcrumbItem key={crumb.href}>
                  {isLast ? (
                    <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                  ) : (
                    <>
                      <BreadcrumbLink asChild>
                        <Link to={crumb.href}>{crumb.label}</Link>
                      </BreadcrumbLink>
                    </>
                  )}
                </BreadcrumbItem>
                {!isLast && <BreadcrumbSeparator />}
              </React.Fragment>
              )
            })}
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
  );
}

export default TopBar;