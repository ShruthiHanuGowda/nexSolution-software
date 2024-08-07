import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useGetBranches } from 'apis/settings/Business/branch';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { ROUTES } from '@flyksoft/routes/router';

import { BusinessSetupSideBar } from '../BusinessSetupSideBar/BusinessSetupSideBar';

import BranchItem from './partials/BranchItem';
import BranchItemSkeleton from './partials/BranchItemSkeleton';

export const Branches = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const { branches, isLoading } = useGetBranches();
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <>
      <Grid
        container
        sx={{
          border: (theme) => `2px solid ${theme.palette.grey[300]}`,
          borderRadius: (theme) => theme.spacing(4.5),
          boxShadow: (theme) => theme.shadows[11],
          backgroundColor: (theme) => theme.palette.grey[100],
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
          <Grid item xl={2.5} lg={3} md={3} sx={{   overflow: 'scroll',   height:'calc(100vh - 135px)'}}>
            <BusinessSetupSideBar />
          </Grid>
        )}
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2} sx={{   overflow: 'scroll',   height:'calc(100vh - 135px)'}}>
          <Grid item mt={4}>
            <Body2 fontWeight={600} fontSize={20}>
              {t('Branches')}
            </Body2>
          </Grid>
          <Grid item mt={2}>
            <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
              {t(
                'Manage your business locations, contact information and tax rates.'
              )}
            </Body2>
          </Grid>
          {isLoading &&
            new Array(5).fill(0).map((_, i) => <BranchItemSkeleton key={i} />)}
          {branches?.map((branch) => (
            <BranchItem key={branch.id} branch={branch} />
          ))}
          <Grid item ml={1} mb={4} mt={3}>
            <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
              <AddSquare
                style={{ cursor: 'pointer' }}
                onClick={() => navigate(ROUTES.SETTING_ADD_BRANCHES.main.href)}
              />
              <Body2
                alignItems='center'
                justifyContent='center'
                display='flex'
                sx={{
                  ml: 1,
                  color: (theme) => theme.palette.primary.main,
                  cursor: 'pointer',
                }}
                onClick={() => navigate(ROUTES.SETTING_ADD_BRANCHES.main.href)}
              >
                {t('Add Branch')}
              </Body2>
            </Box>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
