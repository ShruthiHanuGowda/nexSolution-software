import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios from 'axios';
import { useAtomValue } from 'jotai';
import React, { ReactNode, useEffect } from 'react';
import { useDispatch } from 'react-redux';

interface WrapperProps {
  children: ReactNode;
}

const Authentication: React.FC<WrapperProps> = ({ children }) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const dispatch = useDispatch();

  useEffect(() => {
    const storedLoginData = localStorage.getItem('loginData');
    if (storedLoginData) {
      const user: any = JSON.parse(storedLoginData);
      axios.defaults.headers.common['token'] = user?.accessToken;
    }

    axios.defaults.headers.common['Content-Type'] = 'application/json';
  }, [loginResponse]);

  useEffect(() => {
    axios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response.status === 401) {
          localStorage.removeItem('loginData');
          window.location.href = 'en/auth/login';
        }
        return Promise.reject(error);
      }
    );
  }, []);

  // useEffect(() => {
  //   const storedLoginData = localStorage.getItem('loginData');
  //   if (
  //     !storedLoginData &&
  //     window.location.pathname !== '/v1/en/auth/login'
  //   ) {
  //     window.location.href = 'en/auth/login';
  //   } else {
  //     const userString = localStorage.getItem('user');
  //     if (userString) {
  //       const user = JSON.parse(userString);
  //       dispatch(setUser(user));
  //     }
  //   }
  // }, [dispatch]);

  return <>{children}</>;
};

export default Authentication;
