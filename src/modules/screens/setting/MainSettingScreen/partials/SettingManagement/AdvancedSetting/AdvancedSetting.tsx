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
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Switch } from '@flyksoft/design/components/importer';

export const AdvancedSetting = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const navigate = useNavigate();
  const [enableOwnerShip, setEnableOwnerShip] = useState(false);
  const [en, setEn] = useState(false);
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
              Advanced Settings
            </Body2>
          </Grid>
          <Grid item mt={2}>
            <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
              Manage advanced settings like customer ownership for booth renter
              business structures where customer lists are kept separate.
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
                    Ownership
                  </Body2>
                </Grid>
                <Grid item mb={2}>
                  <Body2 fontSize={16} fontWeight={600}>
                    Enable ownership
                  </Body2>
                </Grid>
                <Body2 fontWeight={500} fontSize={14} sx={{ color: '#808080' }}>
                  When enabled, a employee can be assigned as the “owner” of
                  customers. This setting allows employees to only have access
                  to their own customers and information and will make it
                  possible to hide other providers’ customer.
                </Body2>
                <Box
                  mt={2}
                  sx={{
                    display: 'flex',
                    justifyContent: 'start',
                    flexDirection: 'row',
                  }}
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
                        checked={enableOwnerShip}
                        onChange={() => setEnableOwnerShip(!enableOwnerShip)}
                      />
                    }
                    label='Enable ownership'
                  />
                </Box>
                {enableOwnerShip ? (
                  <>
                    <Grid item mb={2} mt={4}>
                      <Body2 fontSize={16} fontWeight={600}>
                        Online booking ownership assignment
                      </Body2>
                    </Grid>
                    <Body2
                      fontWeight={500}
                      fontSize={14}
                      sx={{ color: '#808080' }}
                    >
                      When enabled, the selected service provider will be
                      assigned as the owner of new customers that book through
                      online booking. This ownership assignment will only apply
                      to newly created customers.
                    </Body2>
                    <Box
                      mt={2}
                      sx={{
                        display: 'flex',
                        justifyContent: 'start',
                        flexDirection: 'row',
                      }}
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
                            checked={en}
                            onChange={() => setEn(!en)}
                          />
                        }
                        label='Enable ownership'
                      />
                    </Box>
                  </>
                ) : null}
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
