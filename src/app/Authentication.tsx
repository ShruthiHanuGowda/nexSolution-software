import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios from 'axios';
import { useAtomValue, useSetAtom } from 'jotai';
import React, { ReactNode, useEffect } from 'react';
import { globalErrorAtom } from 'store/jotai/globalAtom';


interface WrapperProps {
  children: ReactNode;
}

const Authentication: React.FC<WrapperProps> = ({ children }) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const setError = useSetAtom(globalErrorAtom);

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
          console.log("Ignoring 401 during development");
          // localStorage.removeItem('loginData');
          // window.location.href = 'en/auth/login';
        }
        if (error.response.status === 410) {
          console.log("Ignoring 401 during development");
          // localStorage.removeItem('loginData');
          // window.location.href = 'en/auth/login';
          // setError("Your subscription has expired.")
        }
        return Promise.reject(error);
      }
    );
  }, []);



  return <>{children}</>;
};

export default Authentication;
