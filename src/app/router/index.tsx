import { createHashRouter } from 'react-router-dom';
import App from '../App';
import HomePage from '@/pages/home';
import AboutPage from '@/pages/about';
import ProductsPage from '@/pages/products';

const router = createHashRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'about',
        element: <AboutPage />,
      },
      {
        path: 'products',
        element: <ProductsPage />,
      },
    ],
  },
]);

export default router;
