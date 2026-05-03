import { type RouteConfig, index, layout, prefix, route } from '@react-router/dev/routes';

const devRoutes = import.meta.env.DEV ? prefix('dev', [route('components', 'dev/components.tsx')]) : [];

export default [
  index('routes/home.tsx'),
  route('login', 'routes/login.tsx'),
  layout('routes/app/layout.tsx', [
    ...prefix('app', [
      index('routes/app/generate.tsx'),
      route('history', 'routes/app/history.tsx'),
      route('admin', 'routes/app/admin.tsx'),
    ]),
  ]),
  ...devRoutes,
] satisfies RouteConfig;
