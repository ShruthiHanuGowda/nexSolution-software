import { forwardRef, ForwardRefRenderFunction } from 'react';
import { Paper as MuiPaper, PaperProps } from '@mui/material';

const PaperComponent: ForwardRefRenderFunction<HTMLDivElement, PaperProps> = (
  props,
  ref
) => {
  return <MuiPaper {...props} ref={ref} />;
};

export const Paper = forwardRef(PaperComponent);
