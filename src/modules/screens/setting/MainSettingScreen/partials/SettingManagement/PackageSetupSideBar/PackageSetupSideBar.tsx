import { useGetCombo } from 'apis/settings/combo/comboApis';
import { useGetPackages } from 'apis/settings/PackageSetup/PackageSetup';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { AddFolder } from '@flyksoft/icons/svg/common/AddFolder';
import { AddSvg } from '@flyksoft/icons/svg/common/AddSvg';
import { SideBar } from '@flyksoft/modules/Components/SideBar/SideBar';
import { ROUTES } from '@flyksoft/routes/router';
import { Skeleton } from '@mui/material';
export const PackageSetupSideBar = () => {
  const navigate = useNavigate();
  const { data: packages, isLoading } = useGetPackages();
  const { data: combos, isLoading: comboLoading } = useGetCombo();

  const { t } = useTranslation();
  return (
    <SideBar>
      <Grid sx={{ height: 'calc(100vh - 135px)', overflowY: 'scroll', overflowX: 'hidden', flexWrap: 'nowrap' }} container p={2} direction='column'>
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
          onClick={() => navigate(ROUTES.SETTING_ADD_PACKAGE_SETUP.main.href)}
        >
          {t('Add Package')}
        </Button>
        {/* <Button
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
          onClick={() => navigate(ROUTES.SETTING_PACKAGE_LIST.main.href)}
        >
          {t('Manual Package')}
        </Button> */}
        <Box>

          {isLoading &&
            (<>
              <Skeleton variant='rectangular' width={"100%"} sx={{ mt: 1 }} />
              <Skeleton variant='rectangular' width={"100%"} sx={{ mt: 1 }} />
              <Skeleton variant='rectangular' width={"100%"} sx={{ mt: 1 }} />
              <Skeleton variant='rectangular' width={"100%"} sx={{ mt: 1 }} />
            </>)
          }
          {!isLoading &&
            packages?.results?.map((pckg) => {
              return (
                <Box
                  mt={1.5}
                  sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'flex-left',
                    cursor: 'pointer',
                  }}
                  onClick={() =>
                    navigate(
                      `/${ROUTES.SETTING_PACKAGE_DETAIL_HELPER_ROUTE.main.href}/${pckg.id}/detail`
                    )
                  }
                >
                  <AddFolder />
                  <Body2 fontWeight={600} ml={2}>
                    {pckg.name}
                  </Body2>
                </Box>
              );
            })}
        </Box>
        <Button
          sx={{
            borderRadius: (theme) => theme.spacing(1.5),
            p: 0.5,
            py: 1.2,
            mt: 4,
            mb: 3,
            fontSize: '14px !important',
          }}
          variant='contained'
          size='small'
          fullWidth
          startIcon={<AddSvg />}
          onClick={() => navigate(ROUTES.SETTING_ADD_COMBO_SETUP.main.href)}
        >
          {t('Add Combo')}
        </Button>
        <Box>
          {comboLoading &&
            (<>
              <Skeleton variant='rectangular' width={"100%"} sx={{ mt: 1 }} />
              <Skeleton variant='rectangular' width={"100%"} sx={{ mt: 1 }} />
              <Skeleton variant='rectangular' width={"100%"} sx={{ mt: 1 }} />
              <Skeleton variant='rectangular' width={"100%"} sx={{ mt: 1 }} />
            </>)
          }
          {!comboLoading &&
            combos?.results?.map((pckg) => {
              return (
                <Box
                  mt={1.5}
                  sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'flex-left',
                    cursor: 'pointer',
                  }}
                  onClick={() =>
                    navigate(
                      `/${ROUTES.SETTING_COMBO_DETAIL_HELPER_ROUTE.main.href}/${pckg.id}/detail`
                    )
                  }
                >
                  <AddFolder />
                  <Body2 fontWeight={600} ml={2}>
                    {pckg.name}
                  </Body2>
                </Box>
              );
            })}
        </Box>
      </Grid>
    </SideBar >
  );
};
