import "@tanstack/react-router"

declare module "@tanstack/react-router" {
  interface Register {
    staticData: {
      breadcrumb?: string
    }
  }
}