import { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Switch } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { Box } from '@flyksoft/design/components/importer';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { InputText } from '@flyksoft/design/components';

interface settingOpt {
  id: number;
  duration: string;
  price: string;
  lable: string;
  additionalOptionActive: boolean;
}

export const ServiceEmployee = () => {
  const [proccesingTime, setProccesingTime] = useState<boolean>(false);
  const [settingArr, setSettingArr] = useState<Array<settingOpt>>([
    {
      id: 1,
      duration: '45 min',
      price: '20',
      lable: 'Saniya-V',
      additionalOptionActive: false,
    },
    {
      id: 2,
      duration: '30 min',
      price: '21',
      lable: 'Tini-Mose',
      additionalOptionActive: false,
    },
    {
      id: 3,
      duration: '45 min',
      price: '21',
      lable: 'Tina-Sam',
      additionalOptionActive: false,
    },
    {
      id: 4,
      duration: '30 min',
      price: '21',
      lable: 'Maria-Ela',
      additionalOptionActive: false,
    },
  ]);
  const theme = useTheme();

  function handleProccesChange() {
    setProccesingTime(!proccesingTime);
  }
  function handleAdditionalOptionActivation(id: number) {
    setSettingArr((prevState) =>
      prevState.map((setting) => {
        if (setting.id === id) {
          return {
            ...setting,
            additionalOptionActive: true,
          };
        } else return setting;
      })
    );
  }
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
              {/* <InputText label='45min' value="45min" variant='standard' placeholder="hello" /> */}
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
          {!el.additionalOptionActive ? (
            <Grid item ml={6}>
              <Body2
                fontWeight={500}
                sx={{
                  color: (theme) => theme.palette.primary.main,
                  cursor: 'pointer',
                }}
                fontSize={16}
                onClick={() => handleAdditionalOptionActivation(el.id)}
              >
                Additional Option
              </Body2>
            </Grid>
          ) : null}
          {el.additionalOptionActive ? (
            <Grid container direction='row'>
              <Grid
                item
                lg={12}
                sx={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}
                mt={2}
                ml={6}
              >
                <Body2 fontSize={15} fontWeight={500}>
                  Enable in online booking
                </Body2>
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
                />
              </Grid>
              <Grid
                item
                lg={12}
                sx={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}
                mt={3}
                ml={6}
              >
                <Body2 fontSize={15} fontWeigh={500}>
                  Online booking
                </Body2>
                <Body2
                  fontWeigh={600}
                  fontSize={14}
                  sx={{ color: '#5546A0', cursor: 'pointer' }}
                >
                  Direct link
                </Body2>
              </Grid>
            </Grid>
          ) : null}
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
