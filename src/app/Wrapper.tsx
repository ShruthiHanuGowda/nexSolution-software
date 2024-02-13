import React, { useEffect, ReactNode } from 'react';
import { useDispatch } from 'react-redux';
import { setUser } from 'reducers/loginReducer';

interface WrapperProps {
  children: ReactNode;
}
const Wrapper: React.FC<WrapperProps> = ({ children }) => {
  const dispatch = useDispatch();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  useEffect(() => {
    console.log('window.location.pathname: ', window.location.pathname);
    if (
      !user?.accessToken &&
      window.location.pathname != '/.website_85dc0ab0/en/auth/login'
    ) {
      window.location.href = 'en/auth/login';
    }
    dispatch(setUser(user));
  }, []);
  return <>{children}</>;
};

export default Wrapper;
