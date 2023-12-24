import { forwardRef, type ForwardRefRenderFunction } from 'react';
import { RatingProps } from '@mui/lab';
import { Rating as MuiRating } from '@mui/lab';

import { EmptyStarSvg, FillStarSvg } from '@flyksoft/icons/index';

const RatingComponent: ForwardRefRenderFunction<HTMLDivElement, RatingProps> = (
  props,
  ref
) => {
  return (
    <MuiRating
      icon={<FillStarSvg fontSize='inherit' />}
      emptyIcon={<EmptyStarSvg fontSize='inherit' />}
      ref={ref}
      {...props}
    />
  );
};

export const Rating = forwardRef(RatingComponent);
