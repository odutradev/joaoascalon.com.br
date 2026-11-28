import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Suspense } from "react";

import ReloadHandler from "@routes/components/reloadHandler";
import AppLayout from "@components/appLayout";
import Loading from "@components/loading";
import useAuthStore from "@stores/auth";
import { privateRoutes, publicRoutes } from "./routes";

import type { ReactNode } from "react";
import type { AppRoute } from "./types";

const Router = () => {
  const { auth } = useAuthStore();

  const guard = ({ element, requiredRole }: AppRoute): ReactNode => {
    if (requiredRole && auth.role !== requiredRole) return <Navigate to="/home" replace />;
    return <Suspense fallback={<Loading />}>{element}</Suspense>;
  };

  return (
    <BrowserRouter>
      <ReloadHandler />
      <Routes>
        {publicRoutes.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={<Suspense fallback={<Loading fullScreen />}>{route.element}</Suspense>}
          />
        ))}

        <Route element={auth.isAuthenticated ? <AppLayout /> : <Navigate to="/signin" replace />}>
          {privateRoutes.map((route) => (
            <Route key={route.path} path={route.path} element={guard(route)} />
          ))}
        </Route>

        <Route path="/" element={<Navigate to={auth.isAuthenticated ? "/home" : "/signin"} replace />} />
        <Route path="*" element={<Navigate to="/not-found" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
