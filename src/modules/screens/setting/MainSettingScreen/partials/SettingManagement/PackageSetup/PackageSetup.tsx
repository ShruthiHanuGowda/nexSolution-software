import { Grid } from '@flyksoft/design/components/importer';
import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { SideBar } from '@flyksoft/modules/Components/SideBar/SideBar';
import useMediaQuery from '@mui/material/useMediaQuery';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { AddSvg } from '@flyksoft/icons/svg';
import { AddColoredSvg } from '@flyksoft/icons/svg/common/AddColoredSvg';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@flyksoft/routes/router';

export const PackageSetup = () => {
  const matches = useMediaQuery('(min-width:900px)');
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
            <SideBar>
              <Grid container p={2} direction='column'>
                <Button
                  sx={{
                    borderRadius: (theme) => theme.spacing(1.5),
                    p: 0.5,
                    py: 1.2,
                    mt: 0,
                    mb: 3,
                    fontSize: '14px !important',
                  }}
                  variant='contained'
                  size='small'
                  fullWidth
                  startIcon={<AddSvg />}
                  onClick={() =>
                    navigate(ROUTES.SETTING_ADD_PACKAGE_SETUP.main.href)
                  }
                >
                  Add Package
                </Button>
                <Button
                  sx={{
                    borderRadius: (theme) => theme.spacing(1.5),
                    p: 0.5,
                    py: 1.2,
                    mt: 0,
                    mb: 3,
                    fontSize: '14px !important',
                  }}
                  variant='outlined'
                  size='small'
                  fullWidth
                  startIcon={<AddColoredSvg />}
                  onClick={() =>
                    navigate(ROUTES.SETTING_ADD_MANUAL_PACKAGE.main.href)
                  }
                >
                  Manual Package
                </Button>
              </Grid>
            </SideBar>
          </Grid>
        )}
        <Grid item xl={9.5} lg={8.5} md={9} sm={12} xs={12}>
          <Grid container p={4}>
            <Grid item lg={12}>
              <Body1 fontSize={24} fontWeight={600} sx={{ color: '#101010' }}>
                Package Setup
              </Body1>
            </Grid>
            <Grid item lg={12} mt={3}>
              <Body2
                fontSize={16}
                fontWeight={600}
                sx={{ color: '#808080', maxWidth: '500px', lineHeight: '30px' }}
              >
                Packages, also called bundles , allow you to sell multiple
                services(usually at a discounted rate) at once, e.g. “5
                Manicures” or “5 Facial Treatments” .
              </Body2>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
