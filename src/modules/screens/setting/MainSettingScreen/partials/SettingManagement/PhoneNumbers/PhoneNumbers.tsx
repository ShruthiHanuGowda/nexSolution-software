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

export const PhoneNumbers = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const navigate = useNavigate();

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
              Phone Numbers
            </Body2>
          </Grid>
          <Grid item mt={2}>
            <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
              Manage your business phone numbers.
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
              <Grid container>
                <Body2 mb={4} fontSize={20} fontWeight={600}>
                  (+971) 44801013
                </Body2>
                <Body2 fontWeight={500} fontSize={14} sx={{color : '#808080'}}>
                  This is a unique phone number assigned to your business and
                  will be used for all automated messages as well as Two-Way
                  Texting.
                </Body2>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
