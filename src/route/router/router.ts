import { createBrowserRouter, createHashRouter } from 'react-router-dom';
import { routesConfig } from '../routesConfig/routesConfig';

export const router =
  import.meta.env.VITE_ROUTER_TYPE === 'browser'
    ? createBrowserRouter(routesConfig)
    : createHashRouter(routesConfig);
