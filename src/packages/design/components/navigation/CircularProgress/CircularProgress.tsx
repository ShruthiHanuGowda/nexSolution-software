import { Box, CircularProgress as MuiCircleProgress } from '@mui/material';

import { Typography } from '@flyksoft/design';

import { styles } from './circularProgress.styles';
import { CircularProgressProps } from './types';

export const CircularProgress = (
  props: CircularProgressProps & { value: number }
) => {
  return (
    <Box sx={styles.mainBox}>
      <MuiCircleProgress
        thickness={2.2}
        variant='determinate'
        disableShrink
        sx={{
          zIndex: 3,
        }}
        {...props}
      />
      <Box sx={styles.firstBox}>
        <Box sx={styles.secondBox}>
          <Typography color={'primary.main'} variant='body1'>{`${Math.round(
            props.value
          )}%`}</Typography>
        </Box>
      </Box>
    </Box>
  );
};
