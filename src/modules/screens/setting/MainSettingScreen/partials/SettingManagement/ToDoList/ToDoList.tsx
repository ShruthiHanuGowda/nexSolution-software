import { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import useMediaQuery from '@mui/material/useMediaQuery';
import { BusinessSetupSideBar } from '../BusinessSetupSideBar/BusinessSetupSideBar';
import { useTheme } from '@mui/system';
import { useNavigate } from 'react-router-dom';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { AddSvg } from '@flyksoft/icons/svg/common/AddSvg';
import { ArrowLeft } from '@flyksoft/icons/svg/common copy/ArrowLeft';
import { ArrowRight } from '@flyksoft/icons/svg/common/ArrowRight';
import { Box } from '@flyksoft/design/components/importer';
import { DropMenue } from '@flyksoft/modules/Components/DropMenue/DropMenue';
import { ROUTES } from '@flyksoft/routes/router';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';
export const ToDoList = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const navigate = useNavigate();
  const DropMenueItems = [
    {
      lable: 'Edit',
      icon: <EditSvg />,
      onClick: () => navigate(ROUTES.SETTING_EDIT_EXPENSES.main.href),
    },
    {
      lable: 'Delete',
      icon: <DeleteSvg />,
      onClick: () => console.log('deletion'),
    },
  ];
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
              To-Do-list
            </Body2>
          </Grid>
          <Grid item mt={2}>
            <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
              Manage your daily to-do list, appointments or new hires.
            </Body2>
          </Grid>
          <Grid item mt={4}>
            <Button
              sx={{
                borderRadius: (theme) => theme.spacing(1.5),
                p: 0.5,
                py: 1.2,
                mt: 0,
                mb: 3,
                fontSize: '14px !important',
                width: '170px',
              }}
              variant='contained'
              size='small'
              fullWidth
              startIcon={<AddSvg />}
              onClick={() => navigate(ROUTES.SETTING_ADD_TODO_LIST.main.href)}
            >
              Add To-Do-List
            </Button>
          </Grid>
          <Grid item mb={2}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'start',
              }}
            >
              <ArrowLeft />
              <Body2 fontSize={15} fontWeight={500}>
                November, 2024
              </Body2>
              <ArrowRight />
            </Box>
          </Grid>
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
          >
            <Grid
              item
              sx={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-between',
                width: '100%',
              }}
            >
              <Body2>Cleaning the massage room</Body2>
              <DropMenue items={DropMenueItems} />
            </Grid>
            <Grid item>
              <Body2 fontWeight={400} fontSize={12}>
                Done
              </Body2>
            </Grid>
            <Grid item>
              <Body2 fontWeight={400} fontSize={12}>
                11/5/2023
              </Body2>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
