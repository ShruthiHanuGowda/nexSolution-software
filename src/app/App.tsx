import { RouterProvider } from 'react-router-dom';

import { ThemeProvider } from '@flyksoft/design/theme';
import { router } from '@flyksoft/routes';

import '@flyksoft/static/index.css';

export const App = () => {
  return (
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
};
