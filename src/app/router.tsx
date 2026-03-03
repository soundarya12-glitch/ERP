import {
  createRouter,
  createRootRoute,
  createRoute,
} from "@tanstack/react-router"

import PublicLayout from "@/layout/PublicLayout"
import AppLayout from "@/layout/AppLayout"
import { ProtectedRoute } from "@/auth/auth.guard"

import LoginPage from "@/auth/pages/LoginPage"
import SignupEmailPage from "@/auth/pages/SignupEmailPage"
import SignupDetailsPage from "@/auth/pages/SignupDetailsPage"
import Dashboard from "@/modules/dashboard/pages/Dashboard"
import { usersRoute } from "@/modules/users/users.route"
import { contactsRoute, contactsNewRoute, contactsListRoute, contactsEditRoute } from "@/modules/contacts/contacts.route"
import "@/router.types"


/* ---------------- Root ---------------- */

export const rootRoute = createRootRoute()

/* ---------------- Public Layout ---------------- */

const publicLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "public",
  component: PublicLayout,
})

const loginRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/login",
  component: LoginPage,
})

const signupEmailRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/signup/email",
  component: SignupEmailPage,
})

const signupDetailsRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/signup/details",
  component: SignupDetailsPage,
})

/* ---------------- Protected Layout ---------------- */

export const protectedLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "protected",
  component: () => (
    <ProtectedRoute>
      <AppLayout />
    </ProtectedRoute>
  ),
})

const dashboardRoute = createRoute({
  getParentRoute: () => protectedLayoutRoute,
  path: "/",
  component: Dashboard,
  staticData: {
    breadcrumb: "Dashboard",
  }
})

/* ---------------- Route Tree ---------------- */

const routeTree = rootRoute.addChildren([
  publicLayoutRoute.addChildren([loginRoute, signupEmailRoute, signupDetailsRoute]),
  protectedLayoutRoute.addChildren([
    dashboardRoute,
    usersRoute,
    contactsRoute.addChildren([
      contactsListRoute,
      contactsNewRoute,
      contactsEditRoute,
    ]),
  ]),
])

export const router = createRouter({
  routeTree,
  context: {},
})