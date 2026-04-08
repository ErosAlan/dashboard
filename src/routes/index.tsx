import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import ErrorPage from '../pages/ErrorPage';
import EmpresaPage from '../pages/EmpresaPage';
import ProductFormPage from '../pages/ProductFormPage';
import DashboardPage from '../pages/DashboardPage';

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        errorElement: <ErrorPage />,
        children: [
            { index: true, element: <DashboardPage /> },
            { path: 'empresas', element: <EmpresaPage /> },
            { path: 'empresas/new', element: <ProductFormPage/> },
            { path: 'empresas/:id/edit', element: <ProductFormPage/> }
        ]
    },


]);

export default router;