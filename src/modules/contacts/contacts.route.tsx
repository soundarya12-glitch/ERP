import { createRoute } from "@tanstack/react-router"
import { protectedLayoutRoute } from "../../app/router"
import ContactsPage from "./pages/contacts"
import { create } from "zustand"
import CreateContactPage from "./pages/createContact"
import EditContactPage from "./pages/editContact"

export const contactsRoute = createRoute({
  getParentRoute: () => protectedLayoutRoute,
  path: "/contacts",
  staticData: { breadcrumb: "Contacts" },
})

// List contacts
export const contactsListRoute = createRoute({
  getParentRoute: () => contactsRoute,
  path: "/",
  component: ContactsPage,
})

// Create new contact
export const contactsNewRoute = createRoute({
  getParentRoute: () => contactsRoute,
  path: "new",
  component: CreateContactPage,
  staticData: { breadcrumb: "New" },
})

// Edit contact
export const contactsEditRoute = createRoute({
  getParentRoute: () => contactsRoute,
  path: "$id/edit",
  component: EditContactPage,
  staticData: { breadcrumb: "Edit" },
})