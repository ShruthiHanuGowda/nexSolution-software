import { useState } from 'react';
import {
  Grid,
  Box,
  Switch,
  FormControlLabel,
} from '@flyksoft/design/components/importer';
import { useTheme } from '@flyksoft/design/hooks/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { useNavigate } from 'react-router-dom';

export const AdvanceCategoryEdit = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [onlyOnlineBooking, setOnlyOnlineBooking] = useState<boolean>(false);
  return (
    <Grid
      container
      p={2}
      lg={8}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '600px', // Default width for larger screens
        [theme.breakpoints.down('sm')]: {
          width: 'auto', // Set width to auto for screens under 800px
        },
      }}
      direction='column'
    >
      <Grid container direction='column'>
        <Grid item mt={2}>
          <Body2 fontWeight={600} fontSize={20}>
            Advance
          </Body2>
        </Grid>
        <Grid item mb={2} mt={4}>
          <FormControlLabel
            control={
              <Switch
                checked={onlyOnlineBooking}
                onChange={() => setOnlyOnlineBooking(!onlyOnlineBooking)}
                name='Only show in online booking with direct link'
              />
            }
            label='Only show in online booking with direct link'
          />
        </Grid>
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => navigate(-1)}>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
        >
          Create
        </Button>
      </Box>
    </Grid>
  );
};
