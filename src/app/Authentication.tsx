import React, { ReactNode, useEffect } from 'react';
import { loginResponseAtom } from 'apis/Login/LoginApi';
import { useAtomValue } from 'jotai';

interface WrapperProps {
  children: ReactNode;
}

const Authentication: React.FC<WrapperProps> = ({ children }) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  // useEffect(() => {
  //   if (
  //     !loginResponse?.accessToken &&
  //     window.location.pathname != '/.website_85dc0ab0/en/auth/login'
  //   ) {
  //     window.location.href = 'en/auth/login';
  //   }
  // }, [loginResponse]);

  return <>{children}</>;
};

export default Authentication;
