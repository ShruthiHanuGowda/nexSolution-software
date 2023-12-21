import { forwardRef, type ForwardRefRenderFunction } from 'react';
import { Container as MuiContainer, ContainerProps } from '@mui/material';

const ContainerComponent: ForwardRefRenderFunction<
  HTMLDivElement,
  ContainerProps
> = (props, ref) => {
  return <MuiContainer ref={ref} {...props} />;
};

export const Container = forwardRef(ContainerComponent);
