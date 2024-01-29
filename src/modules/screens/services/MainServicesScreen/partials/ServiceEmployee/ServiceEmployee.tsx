import { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Switch } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { Box } from '@flyksoft/design/components/importer';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';

export const ServiceEmployee = () => {
  const [proccesingTime, setProccesingTime] = useState<boolean>(false);
  const theme = useTheme();

  function handleProccesChange() {
    setProccesingTime(!proccesingTime);
  }
  const settingArr = [
    {
      duration: '45 min',
      price: '20',
      label: 'Saniya-V',
    },
    {
      duration: '30 min',
      price: '21',
      label: 'Tini-Mose',
    },
    {
      duration: '45 min',
      price: '21',
      label: 'Tina-Sam',
    },
    {
      duration: '30 min',
      price: '21',
      label: 'Maria-Ela',
    },
  ];
  return (
    <Grid
      container
      p={2}
      lg={8}
      sx={{
        width: '600px', // Default width for larger screens
        [theme.breakpoints.down('sm')]: {
          width: 'auto', // Set width to auto for screens under 800px
        },
      }}
      direction='column'
      spacing={2}
    >
      {settingArr.map((el) => (
        <Grid
          container
          direction='column'
          p={2}
          sx={{
            backgroundColor: (theme: any) => theme.palette.background.paper,
            border: (theme) => `2px solid ${theme.palette.grey[300]}`,
            borderRadius: (theme: any) => theme.spacing(2.5),
          }}
          mb={2}
        >
          <Grid item mb={4}>
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '16px',
                  fontWeight: 600,
                },
              }}
              control={
                <Switch
                  checked={proccesingTime}
                  onChange={handleProccesChange}
                  name='Saniya-V'
                />
              }
              label={el.label}
            />
          </Grid>
          <Grid container justifyContent='space-between' direction='row' mb={4}>
            <Grid item ml={6}>
              <Body2 fontSize={16} fontWeight={500}>
                Duration
              </Body2>
            </Grid>
            <Grid item>
              <Body2
                pl={4}
                fontSize={16}
                fontWeight={500}
                sx={{
                  borderBottom: (theme) =>
                    `2px solid ${theme.palette.grey[300]}`,
                }}
              >
                {el.duration}
              </Body2>
            </Grid>
          </Grid>
          <Grid container justifyContent='space-between' mb={4}>
            <Grid item ml={6}>
              <Body2 fontSize={16} fontWeight={500}>
                Price
              </Body2>
            </Grid>
            <Grid item>
              <Body2
                pl={4}
                fontWeight={500}
                fontSize={16}
                sx={{
                  borderBottom: (theme) =>
                    `2px solid ${theme.palette.grey[300]}`,
                }}
              >
                AED {el.price}
              </Body2>
            </Grid>
          </Grid>
          <Grid item ml={6}>
            <Body2
              fontWeight={500}
              sx={{ color: (theme) => theme.palette.primary.main }}
              fontSize={16}
            >
              Additional Option
            </Body2>
          </Grid>
        </Grid>
      ))}
      <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
        <AddSquare
          style={{ cursor: 'pointer' }}
          onClick={() => console.log('ads')}
        />{' '}
        <Body2
          alignItems='center'
          justifyContent='center'
          display='flex'
          fontSize={15}
          fontWeight={500}
          sx={{
            ml: 1,
            color: (theme: any) => theme.palette.primary.main,
            cursor: 'pointer',
          }}
          onClick={() => console.log('aididi')}
        >
          Add New Employee
        </Body2>
      </Box>
    </Grid>
  );
};
