import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios from 'axios';
import { useAtomValue } from 'jotai';
import React, { ReactNode, useEffect } from 'react';


interface WrapperProps {
  children: ReactNode;
}

const Authentication: React.FC<WrapperProps> = ({ children }) => {
  const loginResponse = useAtomValue(loginResponseAtom);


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



  return <>{children}</>;
};

export default Authentication;
