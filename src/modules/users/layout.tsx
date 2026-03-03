import { Outlet } from "@tanstack/react-router"

export default function UsersLayout() {
  return (
    <div className="flex flex-1 flex-col">
      <Outlet /> {/* children pages will render here */}
    </div>
  )
}