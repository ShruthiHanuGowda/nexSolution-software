import { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import {
  Body2,
  Body1,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import useMediaQuery from '@mui/material/useMediaQuery';
import { BusinessSetupSideBar } from '../BusinessSetupSideBar/BusinessSetupSideBar';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import { useTheme } from '@mui/system';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Switch } from '@flyksoft/design/components/importer';
import { Box } from '@flyksoft/design/components/importer';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@flyksoft/routes/router';

const BranchInfo = [
  {
    title: 'Address',
    info: 'state, city, address, zip code',
  },
  {
    title: 'Branch type',
    info: 'Spa',
  },
  {
    title: 'Email',
    info: 'mohammadib2024@gmail.com',
  },
  {
    title: 'Phone Number',
    info: '+971546879201',
  },
  {
    title: 'Service tax rate',
    info: '5%',
  },
  {
    title: 'Product tax rate',
    info: '5%',
  },
];

export const Branches = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const navigate = useNavigate();
  const [salon, setSalon] = useState(false);
  const [bay, setBay] = useState(false);

  return (
    <>
      <Grid
        container
        sx={{
          border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
          borderRadius: (theme: any) => theme.spacing(4.5),
          boxShadow: (theme: any) => theme.shadows[11],
          backgroundColor: (theme: any) => theme.palette.grey[100],
          overflow: 'hidden',
          mr: { lg: 3, xs: 2 },
          ml: { lg: 3, xs: 2 },
          width: 'auto',
          justifyContent: {
            xs: 'center',
            lg: 'start',
          },
        }}
      >
        {matches && (
          <Grid item xl={2.5} lg={3} md={3}>
            <BusinessSetupSideBar />
          </Grid>
        )}
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2}>
          <Grid item mt={4}>
            <Body2 fontWeight={600} fontSize={20}>
              Branches
            </Body2>
          </Grid>
          <Grid item mt={2}>
            <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
              Manage your business locations, contact information and tax rates.
            </Body2>
          </Grid>
          <Grid item>
            <Grid
              container
              p={2}
              lg={8}
              sx={{
                borderRadius: (theme: any) => theme.spacing(2.5),
                border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
                backgroundColor: (theme: any) => theme.palette.background.paper,
                width: '550px',
                [theme.breakpoints.down('sm')]: {
                  width: 'auto',
                },
              }}
              direction='column'
              mt={4}
              mb={2}
            >
              <Grid
                container
                justifyContent='space-between'
                alignItems='center'
              >
                <FormControlLabel
                  sx={{
                    '& .MuiTypography-root': {
                      fontSize: '16px',
                      fontWeight: 500,
                    },
                  }}
                  control={
                    <Switch
                      defaultChecked={true}
                      sx={{ mr: 2 }}
                      size='medium'
                      checked={salon}
                      onChange={() => setSalon(!salon)}
                    />
                  }
                  label='Beautiful Minds Salon'
                />
                <Button
                  sx={{
                    borderRadius: (theme) => theme.spacing(1.5),
                    backgroundColor: (theme: any) =>
                      theme.palette.background.paper,
                    border: (theme: any) =>
                      `1px solid ${theme.palette.grey[400]} !important`,
                    color: 'black !important',
                    p: 1,
                    py: 1,
                    pl: 2,
                    pr: 2,
                    fontSize: '16px !important',
                  }}
                  variant='outlined'
                  size='small'
                  startIcon={<EditSvg />}
                  onClick={() =>
                    navigate(ROUTES.SETTING_EDIT_BRANCHES.main.href)
                  }
                >
                  Edit
                </Button>
              </Grid>
              {BranchInfo.map((data) => (
                <Grid item mt={2.5}>
                  <Body1
                    sx={{
                      color: '#808080',
                    }}
                    fontWeight={600}
                    fontSize={16}
                    mb={0.5}
                  >
                    {data.title}
                  </Body1>
                  <Body2 fontSize={15} fontWeight={500}>
                    {data.info}
                  </Body2>
                </Grid>
              ))}
            </Grid>
          </Grid>
          <Grid item>
            <Grid
              container
              p={2}
              lg={8}
              sx={{
                borderRadius: (theme: any) => theme.spacing(2.5),
                border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
                backgroundColor: (theme: any) => theme.palette.background.paper,
                width: '550px',
                [theme.breakpoints.down('sm')]: {
                  width: 'auto',
                },
              }}
              direction='column'
              mt={4}
            >
              <FormControlLabel
                sx={{
                  '& .MuiTypography-root': {
                    fontSize: '16px',
                    fontWeight: 500,
                  },
                }}
                control={
                  <Switch
                    defaultChecked={true}
                    sx={{ mr: 2 }}
                    size='medium'
                    checked={bay}
                    onChange={() => setBay(!bay)}
                  />
                }
                label='Beautiful Minds Salon Business Bay'
              />
            </Grid>
          </Grid>
          <Grid item ml={1} mb={4} mt={3}>
            <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
              <AddSquare
                style={{ cursor: 'pointer' }}
                onClick={() => navigate(ROUTES.SETTING_ADD_BRANCHES.main.href)}
              />{' '}
              <Body2
                alignItems='center'
                justifyContent='center'
                display='flex'
                sx={{
                  ml: 1,
                  color: (theme: any) => theme.palette.primary.main,
                  cursor: 'pointer',
                }}
                onClick={() => navigate(ROUTES.SETTING_ADD_BRANCHES.main.href)}
              >
                Add Branch
              </Body2>
            </Box>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
