import { FunctionComponent, ReactNode, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';

export const Providers: FunctionComponent<{ children?: ReactNode }> = ({
  children,
}) => {
  const navigate = useNavigate();
  useEffect(() => {
    if (location.pathname === '/') {
      navigate(`/${Cookies.get('lang') ?? 'en'}/`);
    }
  }, []);
  return <>{children}</>;
};
