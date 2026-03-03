import { createRoute } from "@tanstack/react-router"
import { protectedLayoutRoute } from "../../app/router"

import UsersLayout from "./layout"
import UsersPage from "./pages/users"
import AddUserPage from "./pages/createUser"
import EditUserPage from "./pages/edituser"

// parent layout
export const usersRoute = createRoute({
  getParentRoute: () => protectedLayoutRoute,
  path: "/users",
  component: UsersLayout, // ✅ must be a React component
  staticData: { breadcrumb: "Users" },
})

// child routes
export const usersIndexRoute = createRoute({
  getParentRoute: () => usersRoute,
  path: "/", 
  component: UsersPage, // ✅ this shows your new table
})

export const usersNewRoute = createRoute({
  getParentRoute: () => usersRoute,
  path: "add",
  component: AddUserPage,
  staticData: { breadcrumb: "New" },
})

export const usersEditRoute = createRoute({
  getParentRoute: () => usersRoute,
  path: "edit/$id",
  component: EditUserPage,
  staticData: { breadcrumb: "Edit" },
})

usersRoute.addChildren([
  usersIndexRoute,
  usersNewRoute,
  usersEditRoute,
])
