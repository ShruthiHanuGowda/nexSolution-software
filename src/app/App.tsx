import { RouterProvider } from 'react-router-dom';
import { RecoilRoot } from 'recoil';

import { ThemeProvider } from '@flyksoft/design/theme';
import { router } from '@flyksoft/routes';

import { Provider } from 'react-redux';
import store from '../store/store';

import '@flyksoft/static/index.css';
import Wrapper from './Wrapper';

export const App = () => {
  return (
    <RecoilRoot>
      <Provider store={store}>
          <Wrapper>
            <ThemeProvider>
              <RouterProvider router={router} />
            </ThemeProvider>
          </Wrapper>
      </Provider>
    </RecoilRoot>
  );
};
