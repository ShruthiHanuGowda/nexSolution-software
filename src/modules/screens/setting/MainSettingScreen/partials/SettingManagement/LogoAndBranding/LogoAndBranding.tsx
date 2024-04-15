import { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import {
  Body2,
  Body1,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import useMediaQuery from '@mui/material/useMediaQuery';
import { BusinessSetupSideBar } from '../BusinessSetupSideBar/BusinessSetupSideBar';
import { useTheme } from '@mui/system';
import { Box } from '@flyksoft/design/components/importer';
import { useNavigate } from 'react-router-dom';
import { UploadFile } from '@flyksoft/icons/svg/common/UploadFile';

export const LogoAndBranding = () => {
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
              Logo & Branding
            </Body2>
          </Grid>
          <Grid item mt={2}>
            <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
              Customize your client page with your logo, and cover image.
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
              <Grid container direction='column'>
                <Grid item>
                  <Body2 mb={4} fontSize={20} fontWeight={600}>
                    Logo & Cover Image
                  </Body2>
                </Grid>
                <Grid item mb={2}>
                  <Body2 fontSize={16} fontWeight={600}>
                    Logo
                  </Body2>
                </Grid>
                <Body2 fontWeight={500} fontSize={14} sx={{ color: '#808080' }}>
                  This is a unique phone number assigned to your business and
                  will be used for all automated messages as well as Two-Way
                  Texting.
                </Body2>
                <Box
                  mt={2}
                  sx={{
                    display: 'flex',
                    justifyContent: 'start',
                    flexDirection: 'row',
                  }}
                >
                  <UploadFile
                    sx={{
                      p: 0,
                      m: 0,
                      mr: 1,
                      cursor: 'pointer',
                    }}
                    fill='#080808'
                  />
                  <Body2>Upload image(s)</Body2>
                </Box>
                <Grid item mb={2} mt={4}>
                  <Body2 fontSize={16} fontWeight={600}>
                    Cover Image
                  </Body2>
                </Grid>
                <Grid item mt={1}>
                  <Body2
                    fontWeight={500}
                    fontSize={14}
                    sx={{ color: '#808080' }}
                  >
                    This is a unique phone number assigned to your business and
                    will be used for all automated messages as well as Two-Way
                    Texting.
                  </Body2>
                </Grid>
                <Grid item>
                  <Box
                    mt={2}
                    sx={{
                      display: 'flex',
                      justifyContent: 'start',
                      flexDirection: 'row',
                    }}
                  >
                    <UploadFile
                      sx={{
                        p: 0,
                        m: 0,
                        mr: 1,
                        cursor: 'pointer',
                      }}
                      fill='#080808'
                    />
                    <Body2>Upload cover image</Body2>
                  </Box>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
