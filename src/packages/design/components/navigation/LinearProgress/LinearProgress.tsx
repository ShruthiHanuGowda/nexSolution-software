import { LinearProgress as MuiLinearProgress } from '@mui/material';
import Box from '@mui/material/Box';

import { Typography } from '@flyksoft/design';

import { styles } from './linearProgress.styles';
import { LinearProgressWithLabelProps } from './types';

export const LinearProgress = (
  props: LinearProgressWithLabelProps & { value: number; steps: number }
) => {
  return (
    <Box sx={styles.mainBox}>
      <Box sx={styles.firstBox}>
        <MuiLinearProgress
          sx={{
            zIndex: 8,
          }}
          variant='determinate'
          {...props}
        />
      </Box>
      <Box sx={styles.secondBox}>
        <Typography variant='body2'>{`${Math.round(
          (props.value * props.steps) / 100
        )} of ${props.steps}`}</Typography>
      </Box>
    </Box>
  );
};
