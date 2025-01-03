import { Skeleton } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import {
  useDeleteManualPackage,
  useGetManualPackageDetails,
} from 'apis/settings/PackageSetup/PackageSetup';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';

import { Hidden, Tab, Tabs } from '@flyksoft/design';
import { Avatar } from '@flyksoft/design/components/dataDisplay/Avatar/Avatar';
import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Divider, Grid } from '@flyksoft/design/components/importer';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';
import { EditFillSvg } from '@flyksoft/icons/svg/common/EditFillSvg';
import { GetPermissionModal } from '@flyksoft/modules/Components';
import { DropMenue } from '@flyksoft/modules/Components/DropMenue/DropMenue';
import { ROUTES } from '@flyksoft/routes/router';

import { PackageSetupSideBar } from '../PackageSetupSideBar/PackageSetupSideBar';

import { PackageDetailList } from './partials/PackageDetailList/PackageDetailList';
import { PackagePaymentList } from './partials/PackagePaymentList/PackagePaymentList';

import './PackageDetail.css';
function CustomTabPanel(props: any) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role='tabpanel'
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <>{children}</>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

const PackagDetails = () => {
  const { t } = useTranslation();
  const [deleteModal, setDeleteModal] = useState(false);
  const DropMenueItems = [
    {
      lable: t('Edit'),
      icon: <EditFillSvg />,
      onClick: () => navigate(ROUTES.SETTING_ADD_MANUAL_PACKAGE.main.href),
    },
    {
      lable: t('Delete'),
      icon: <DeleteSvg />,
      onClick: () => setDeleteModal(true),
    },
  ];
  const {
    deleteManualPackageHandler,
    isLoading: deleteIsLoading,
    isSuccess: deleteIsSuccess,
  } = useDeleteManualPackage();
  useEffect(() => {
    if (deleteIsSuccess) {
      navigate(ROUTES.SETTING_PACKAGE_LIST.main.href);
    }
  }, [deleteIsSuccess]);
  const matches = useMediaQuery('(min-width:900px)');
  const navigate = useNavigate();
  const { id } = useParams();
  const [value, setValue] = useState(0);
  const { manualPackageDetail, isLoading, isSuccess } =
    useGetManualPackageDetails(id);
  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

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
            <PackageSetupSideBar />
          </Grid>
        )}
        <Grid item xl={9.5} lg={8.5} md={9} sm={12} xs={12} mb={20}>
          <Grid
            container
            m={5}
            mr={25}
            p={2}
            sx={{
              borderRadius: (theme: any) => theme.spacing(2.5),
              border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
              backgroundColor: (theme: any) => theme.palette.background.paper,
              width: '90%',
            }}
            direction='column'
          >
            <Grid
              item
              sx={{ display: 'flex', justifyContent: 'space-between' }}
              mt={2}
            >
              <Body2 fontSize={15} fontWeight={500} sx={{ color: '#808080' }}>
                {t('Manual package name')}
              </Body2>
              <Box mr={5}>
                <DropMenue items={DropMenueItems} verticalMenueSvg={false} />
              </Box>
            </Grid>
            <Grid item mt={4} mb={4}>
              <Body2 fontSize={20} fontWeight={600}>
                {manualPackageDetail?.name}
              </Body2>
            </Grid>
            <Divider />
            <Grid item my={3}>
              <Box
                sx={{
                  borderBottom: 1,
                  borderColor: 'divider',
                  width: 'fit-content',
                }}
              >
                <Tabs
                  value={value}
                  onChange={handleChange}
                  aria-label='basic tabs example'
                  sx={{
                    '&.MuiTabs-flexContainer': {
                      justifyContent: 'flex-start !important',
                    },
                    width: 'fit-content',
                  }}
                >
                  <Tab label={t('Details')} {...a11yProps(0)} />
                  <Tab label={t('Payment')} {...a11yProps(1)} />
                </Tabs>
              </Box>
            </Grid>
            <Grid item>
              {isLoading ? (
                <Skeleton width={100} />
              ) : (
                <Box>
                  <CustomTabPanel value={value} index={0}>
                    <Hidden mdDown>
                      <>
                        <Grid
                          item
                          ml={2}
                          mt={2}
                          mb={2}
                          sx={{ display: 'flex', alignItems: 'center' }}
                        >
                          <Avatar
                            sx={{
                              width: { lg: 66, xs: 40 },
                              height: { lg: 66, xs: 40 },
                            }}
                            src={manualPackageDetail?.customer?.image || ''}
                          />
                          <Box
                            ml={3}
                            sx={{ display: 'flex', flexDirection: 'column' }}
                          >
                            <Body2 fontWeight={600} fontSize={16}>
                              {t('Martin Peter')}
                            </Body2>
                            <Body2
                              mt={2}
                              sx={{ color: '#808080' }}
                              fontSize={12}
                              fontWeight={500}
                            >
                              {t('Customer since')}{' '}
                              {moment(
                                manualPackageDetail?.customer?.customerSince
                              ).format('MMM Y')}
                            </Body2>
                          </Box>
                        </Grid>
                        <Grid item ml={2} mt={2}>
                          <Body2
                            mb={2}
                            sx={{ color: '#808080' }}
                            fontSize={15}
                            fontWeight={500}
                          >
                            {t('Expire Date')}
                          </Body2>
                          <Body1 fontSize={14} fontWeight={500}>
                            {t('After')} {manualPackageDetail?.expireMonths}{' '}
                            {t('month')}
                          </Body1>
                        </Grid>
                        <Grid item mt={2}>
                          <PackageDetailList
                            items={manualPackageDetail?.items}
                          />
                        </Grid>
                      </>
                    </Hidden>
                  </CustomTabPanel>
                  <CustomTabPanel value={value} index={1}>
                    <PackagePaymentList />
                  </CustomTabPanel>
                </Box>
              )}
            </Grid>
          </Grid>
        </Grid>
      </Grid>
      <GetPermissionModal
        open={deleteModal}
        onPermission={() => deleteManualPackageHandler(id)}
        onCancelation={() => setDeleteModal(false)}
        onClose={() => setDeleteModal(false)}
        title={t('Delete Manual Package')}
        subtitle={t('Are you sure you want to delete this manaual package?')}
        permButtonText={t('Confirm')}
      />
    </>
  );
};
export default PackagDetails