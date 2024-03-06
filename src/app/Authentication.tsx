import React, { ReactNode, useEffect } from 'react';

interface WrapperProps {
  children: ReactNode;
}

const Authentication: React.FC<WrapperProps> = ({ children }) => {
  useEffect(() => {
    const storedLoginData = localStorage.getItem('loginData');
    if (
      !storedLoginData &&
      window.location.pathname !== '/.website_85dc0ab0/en/auth/login'
    ) {
      window.location.href = 'en/auth/login';
    }
  }, []);

  return <>{children}</>;
};

export default Authentication;
