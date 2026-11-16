import { Navigate } from 'react-router-dom';
import { lazy } from 'react';

import CashManagement from '@pages/cashManagement';
import DataManagement from '@pages/dataManagement';
import NotFound from '@pages/notFound';
import SignIn from '@pages/signIn';
import Home from '@pages/home';

const EventDetailsPage = lazy(() => import('@pages/eventDetails'));
const MembersPage = lazy(() => import('@pages/members'));
const EventsPage = lazy(() => import('@pages/events'));

const routes = [
    {
        path: '/',
        privateRoute: false,
        routes: [
            ['*', <Navigate to="/not-found" replace/>],
            ['/not-found', <NotFound />],
            ['/signin', <SignIn />],
            ['', <Navigate to="/signin" replace />]
        ]
    },
    {
        path: '/',
        privateRoute: true,
        routes: [
            ['cash-management', <CashManagement />],
            ['data-management', <DataManagement />],
            ['home', <Home />],
            ['events', <EventsPage />],
            ['events/:eventId', <EventDetailsPage />],
            ['members', <MembersPage />],
        ]
    }
];

export default routes;