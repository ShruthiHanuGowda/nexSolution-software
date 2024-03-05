import { QueryClient, QueryClientProvider } from 'react-query';
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router-dom';
import { Provider as JotaiProvider } from 'jotai';
import { RecoilRoot } from 'recoil';

import { ThemeProvider } from '@flyksoft/design/theme';
import { router } from '@flyksoft/routes';

import store from '../store/store';

import Authentication from './Authentication';

import '@flyksoft/static/index.css';

const queryClient = new QueryClient();
export const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <JotaiProvider>
        <RecoilRoot>
          <Provider store={store}>
            <Authentication>
              <ThemeProvider>
                <RouterProvider router={router} />
              </ThemeProvider>
            </Authentication>
          </Provider>
        </RecoilRoot>
      </JotaiProvider>
    </QueryClientProvider>
  );
};
