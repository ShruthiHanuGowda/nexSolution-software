import React, { ReactNode, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setUser } from 'reducers';

interface WrapperProps {
  children: ReactNode;
}

const Authentication: React.FC<WrapperProps> = ({ children }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const storedLoginData = localStorage.getItem('loginData');
    if (
      !storedLoginData &&
      window.location.pathname !== '/.website_85dc0ab0/en/auth/login'
    ) {
      window.location.href = 'en/auth/login';
    } else {
      const userString = localStorage.getItem('user');
      if (userString) {
        const user = JSON.parse(userString);
        dispatch(setUser(user));
      }
    }
  }, [dispatch]);

  return <>{children}</>;
};

export default Authentication;
