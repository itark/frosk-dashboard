import { lazy } from 'react';

// project imports
import MainLayout from 'layout/MainLayout';
import Loadable from 'ui-component/Loadable';

// dashboard routing
const DashboardDefault = Loadable(lazy(() => import('views/dashboard/Default')));

// utilities routing
const UtilsTypography = Loadable(lazy(() => import('views/utilities/Typography')));
const UtilsColor = Loadable(lazy(() => import('views/utilities/Color')));
const UtilsShadow = Loadable(lazy(() => import('views/utilities/Shadow')));
const UtilsMaterialIcons = Loadable(lazy(() => import('views/utilities/MaterialIcons')));
const UtilsTablerIcons = Loadable(lazy(() => import('views/utilities/TablerIcons')));

// page routing
const FroskPage = Loadable(lazy(() => import('views/frosk-page')));
const StrategiesPage = Loadable(lazy(() => import('views/strategies-page')));
const ContainerPage = Loadable(lazy(() => import('views/container-page')));
const IndexPage = Loadable(lazy(() => import('views/index-page')));
const PortfolioPage = Loadable(lazy(() => import('views/portfolio-page')));
const PortfolioNewPage = Loadable(lazy(() => import('views/portfolio-new-page')));
const IntradayStrategiesPage = Loadable(lazy(() => import('views/intraday-strategies-page')));
const KrakenAccountPage = Loadable(lazy(() => import('views/kraken-account-page')));
const CoinbaseAccountPage = Loadable(lazy(() => import('views/coinbase-account-page')));

// ==============================|| MAIN ROUTING ||============================== //

const MainRoutes = {
    path: '/',
    element: <MainLayout />,
    children: [
        {
            path: '/',
            element: <DashboardDefault />
        },
        {
            path: 'dashboard',
            children: [
                {
                    path: 'default',
                    element: <DashboardDefault />
                }
            ]
        },
        {
            path: 'utils',
            children: [
                {
                    path: 'util-typography',
                    element: <UtilsTypography />
                }
            ]
        },
        {
            path: 'utils',
            children: [
                {
                    path: 'util-color',
                    element: <UtilsColor />
                }
            ]
        },
        {
            path: 'utils',
            children: [
                {
                    path: 'util-shadow',
                    element: <UtilsShadow />
                }
            ]
        },
        {
            path: 'icons',
            children: [
                {
                    path: 'tabler-icons',
                    element: <UtilsTablerIcons />
                }
            ]
        },
        {
            path: 'icons',
            children: [
                {
                    path: 'material-icons',
                    element: <UtilsMaterialIcons />
                }
            ]
        },
        {
            path: 'container-page',
            element: <ContainerPage />
        },
        {
            path: 'frosk-page',
            element: <FroskPage />
        },
        {
            path: 'strategies-page',
            element: <StrategiesPage />
        },
        {
            path: 'index-page',
            element: <IndexPage/>
        },
        {
            path: 'portfolio-page',
            element: <PortfolioPage />
        },
        {
            path: 'portfolio-new-page',
            element: <PortfolioNewPage />
        },
        {
            path: 'intraday-strategies-page',
            element: <IntradayStrategiesPage />
        },
        {
            path: 'kraken-account-page',
            element: <KrakenAccountPage />
        },
        {
            path: 'coinbase-account-page',
            element: <CoinbaseAccountPage />
        },
    ]
};

export default MainRoutes;
