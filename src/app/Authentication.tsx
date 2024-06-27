import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios from 'axios';
import { useAtom, useAtomValue } from 'jotai';
import React, { ReactNode, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setUser } from 'reducers';
import { branchIdAtomEffect } from 'store/jotai/branch';

interface WrapperProps {
  children: ReactNode;
}

const Authentication: React.FC<WrapperProps> = ({ children }) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  useAtom(branchIdAtomEffect);
  const dispatch = useDispatch();

  useEffect(() => {
    axios.defaults.headers.common['token'] = loginResponse?.accessToken;
    axios.defaults.headers.common['Content-Type'] = 'application/json';
  }, [loginResponse]);

  useEffect(() => {
    axios.interceptors.response.use(
      (response) => response,
      (error) => {
        // alert("ss")

        if (error.response.status === 401) {
          localStorage.removeItem('loginData');
          window.location.href = 'en/auth/login';
        }
        return Promise.reject(error);
      }
    );
  }, []);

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
