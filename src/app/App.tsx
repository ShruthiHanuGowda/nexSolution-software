import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { ClickToComponent } from 'click-to-react-component';
import { Provider as JotaiProvider } from 'jotai';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router-dom';
import { RecoilRoot } from 'recoil';

import { ThemeProvider } from '@flyksoft/design/theme';
import { router } from '@flyksoft/routes';

import store from '../store/store';

import Authentication from './Authentication';

import ErrorSnakeBars from '@flyksoft/modules/Components/ErrorAndSuccessMessages/ErrorSnakeBars';
import SuccessSnakeBars from '@flyksoft/modules/Components/ErrorAndSuccessMessages/SuccessSnakeBars';
import '@flyksoft/static/index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Set staleTime to 5 minutes
      staleTime: 5 * 60 * 1000,
      // Set cacheTime to 60 minutes
      cacheTime: 60 * 60 * 1000,
      // Set the retry count for queries here
      retry: 1, // Set the retry count for queries here
    },
    mutations: {
      retry: 1, // Set the retry count for mutations here
    },
  },
});
export const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      {/* <ReactQueryDevtools initialIsOpen={false} /> */}
      <JotaiProvider>
        <RecoilRoot>
          <Provider store={store}>
            <Authentication>
              <ThemeProvider>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <ClickToComponent />
                  <ErrorSnakeBars/>
                  <SuccessSnakeBars />
                  <RouterProvider router={router} />
                </LocalizationProvider>
              </ThemeProvider>
            </Authentication>
          </Provider>
        </RecoilRoot>
      </JotaiProvider>
    </QueryClientProvider>
  );
};
