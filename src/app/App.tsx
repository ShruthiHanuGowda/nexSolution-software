import { RouterProvider } from 'react-router-dom';
import { RecoilRoot } from 'recoil';

import { ThemeProvider } from '@flyksoft/design/theme';
import { router } from '@flyksoft/routes';

import '@flyksoft/static/index.css';

export const App = () => {
  return (
    <RecoilRoot>
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>
    </RecoilRoot>
  );
};
