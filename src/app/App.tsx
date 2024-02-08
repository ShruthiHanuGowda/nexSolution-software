import { RouterProvider } from 'react-router-dom';
import { RecoilRoot } from 'recoil';

import { ThemeProvider } from '@flyksoft/design/theme';
import { router } from '@flyksoft/routes';

import { Provider } from 'react-redux';
import store from '../store/store';

import '@flyksoft/static/index.css';

export const App = () => {
  return (
    <RecoilRoot>
      <Provider store={store}>
        <ThemeProvider>
          <RouterProvider router={router} />
        </ThemeProvider>
      </Provider>
    </RecoilRoot>
  );
};
