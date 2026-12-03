import { lazy } from "react";

import type { AppRoute } from "./types";

const CashManagementPage = lazy(() => import("@pages/cashManagement"));
const DataManagementPage = lazy(() => import("@pages/dataManagement"));
const EventDetailsPage = lazy(() => import("@pages/eventDetails"));
const MembersPage = lazy(() => import("@pages/members"));
const MascotPage = lazy(() => import("@pages/mascot"));
const NotFoundPage = lazy(() => import("@pages/notFound"));
const WelcomePage = lazy(() => import("@pages/welcome"));
const EventsPage = lazy(() => import("@pages/events"));
const SignInPage = lazy(() => import("@pages/signIn"));
const HomePage = lazy(() => import("@pages/home"));

export const publicRoutes: AppRoute[] = [
  { path: "/", element: <WelcomePage /> },
  { path: "/signin", element: <SignInPage /> },
  { path: "/not-found", element: <NotFoundPage /> }
];

// Rotas dentro do layout com menu; requiredRole restringe a página a um cargo
export const privateRoutes: AppRoute[] = [
  { path: "/home", element: <HomePage /> },
  { path: "/cash-management", element: <CashManagementPage /> },
  { path: "/events", element: <EventsPage /> },
  { path: "/events/:eventId", element: <EventDetailsPage /> },
  { path: "/members", element: <MembersPage /> },
  { path: "/mascote", element: <MascotPage /> },
  { path: "/data-management", element: <DataManagementPage />, requiredRole: "admin" }
];
