import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Suspense } from 'react';

import ReloadHandler from '@routes/components/reloadHandler';
import useAuthStore from '@stores/auth';
import routesPaths from '@routes/routes';
import Loading from '@components/loading';

const Router = () => {
  const { auth } = useAuthStore();
  
  return (
    <BrowserRouter>
      <ReloadHandler />
      <Suspense fallback={<Loading message="Carregando" />}>
      <Routes>
        {routesPaths.map(({ path, privateRoute, routes }) =>
          routes.map(([itemPath, element]) => {
            return (
              <Route
                key={path + itemPath}
                path={path + itemPath}
                element={privateRoute && !auth.isAuthenticated ? <Navigate to="/signin" /> : element}
              />
          )})
        )}
      </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default Router;