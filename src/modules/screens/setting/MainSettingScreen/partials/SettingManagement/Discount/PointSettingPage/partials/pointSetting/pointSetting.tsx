import { Skeleton } from '@mui/material';
import { useTheme } from '@mui/system';
import {
  useAddPointSetting,
  useGetPointSetting,
} from 'apis/settings/Discount/pointSetting';
import { atom, useAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IPointSetting } from 'types/Setting/Discount/PointSetting';

import {
  Body2,
  Button,
  InputText,
  Tab,
  Tabs,
} from '@flyksoft/design/components';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { SwitchWithSubtitle } from '@flyksoft/modules/Components/SwitchWithSubtitle/SwitchWithSubtitle';
import {
  a11yProps,
  CustomTabPanel,
} from '@flyksoft/modules/Components/TabsPanelConfigs/TabasPanelConfigs';

import { GetDiscoverTier } from './partials/getDiscoverTier';
import { GetLoyaltyTier } from './partials/getLoyaltyTier';
import { GetServiceTier } from './partials/getServiceTier';

export const pointSettingAtom = atom<IPointSetting>({
  description: '',
  enableUseForService: false,
  enableUseForDiscount: false,
  enableRewardAccordingBillAmount: false,
  loyaltyAccordingToBillAmounts: [],
  services: [],
  discounts: [],
});

export const PointSetting = () => {
  const theme = useTheme();
  const [value, setValue] = useState(0);
  const [pointsSettingInfo, setPointSettingInfo] = useAtom(pointSettingAtom);
  const { addPointSetting, isLoading, isSuccess } = useAddPointSetting();
  const { pointSettingDetail, isLoading: pointSettingIsLoading } =
    useGetPointSetting();
  const { t } = useTranslation();

  useEffect(() => {
    if (pointSettingDetail) {
      setPointSettingInfo({
        ...pointSettingDetail,
        services: pointSettingDetail?.services?.map((srv) => {
          return {
            ...srv,
            menue: false,
            service: {
              ...srv.service,
              label: srv.service.name,
              serviceID: srv.service.id,
            },
          };
        }),
        discounts: pointSettingDetail?.discounts?.map((dscnt) => {
          return {
            ...dscnt,
            id: Math.floor(Math.random() * 1000000).toString(),
          };
        }),
        loyaltyAccordingToBillAmounts
          : pointSettingDetail?.loyaltyAccordingToBillAmounts
            ?.map((loyal) => {
              return {
                ...loyal,
                id: Math.floor(Math.random() * 1000000).toString(),
              };
            }),
      });
    }
  }, [pointSettingDetail]);


  const handleSave = () => {
    const dataloyalty = pointsSettingInfo.loyaltyAccordingToBillAmounts.map((loyal) => {
      return {
        points: loyal.points,
        billAmount: loyal.billAmount,
      };
    });
    const dataservices = pointsSettingInfo.services.map((srv) => {
      return {
        points: srv.points,
        service: srv.service?.serviceID,
      };
    });
    const datadiscounts = pointsSettingInfo.discounts.map((disc) => {
      return {
        discount: disc.discount,
        points: disc.points,
      };
    });
    addPointSetting({
      ...pointsSettingInfo,
      loyaltyAccordingToBillAmounts: dataloyalty,
      services: dataservices,
      discounts: datadiscounts
    });
  }

  const handleChangeTab = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Grid
      container
      p={2}
      lg={8}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '700px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
      }}
      direction='column'
      mt={4}
      mb={20}
      ml={3}
    >
      <Grid item justifyContent='space-between' alignItems='center'>
        <Body2 mb={3} fontWeight={600} fontSize={20}>
          {t('Point setting')}
        </Body2>
      </Grid>
      <Grid mb={3} item>
        <Body2 fontWeight={600} fontSize={16} sx={{ color: '#808080' }}>
          {t('Use points to book services or get more discounts.')}
        </Body2>
      </Grid>
      {pointSettingIsLoading || isLoading ? (
        <Skeleton />
      ) : (
        <Grid mb={2} item>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
            }}
            fontWeight={500}
            fontSize={13}
            mb={1}
          >
            {t('Description')}
          </Body2>
          <InputText
            size='small'
            placeholder='Enter the description'
            value={pointsSettingInfo.description}
            onChange={(e) =>
              setPointSettingInfo({
                ...pointsSettingInfo,
                description: e.target.value,
              })
            }
            id='description'
          // onChange={handleChange}
          // onBlur={handleBlur}
          />
          {/* {errors.description && touched.description && (
              <ErrorTitle>{errors.description}</ErrorTitle>
            )} */}
        </Grid>
      )}
      {pointSettingIsLoading || isLoading ? (
        <Skeleton />
      ) : (
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs
            sx={{
              // width: { lg: '240px', xs: '100%' },
              pt: 3,
              '.MuiTabs-indicator': {
                height: 3,
              },
              '.MuiTabs-flexContainer': {
                borderBottom: 0,
              },
            }}
            value={value}
            onChange={handleChangeTab}
            aria-label='basic tabs example'
          >

            <Tab label={t('Services')} {...a11yProps(0)} />
            <Tab label={t('Discount')} {...a11yProps(1)} />
            <Tab label={'Loyalty'} {...a11yProps(2)} />
          </Tabs>
        </Box>
      )}
      {pointSettingIsLoading || isLoading ? (
        <Skeleton />
      ) : (
        <>
          <CustomTabPanel value={value} index={0}>
            <Box mt={6}>
              <SwitchWithSubtitle
                checked={!!pointsSettingInfo.enableUseForService}
                onChange={() =>
                  setPointSettingInfo(
                    {
                      ...pointsSettingInfo,
                      enableUseForService: !pointsSettingInfo.enableUseForService
                    }
                  )
                }
                label={t('Use for get service')}
                subtitle={t(
                  'Determine the points required to get the free service.'
                )}
              />
              {pointsSettingInfo.enableUseForService && <GetServiceTier />}
            </Box>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <Box mt={6}>
              <SwitchWithSubtitle
                checked={!!pointsSettingInfo.enableUseForDiscount}
                onChange={() =>
                  setPointSettingInfo(
                    {
                      ...pointsSettingInfo,
                      enableUseForDiscount: !pointsSettingInfo.enableUseForDiscount
                    }
                  )
                }
                label={t('Use for get discount')}
                subtitle={t(
                  'Choose the amount of discount and points to be used.'
                )}
              />
              {pointsSettingInfo.enableUseForDiscount && <GetDiscoverTier />}
            </Box>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={2}>
            <Box mt={6}>
              <SwitchWithSubtitle
                checked={!!pointsSettingInfo.enableRewardAccordingBillAmount}
                onChange={() =>
                  setPointSettingInfo(
                    {
                      ...pointsSettingInfo,
                      enableRewardAccordingBillAmount: !pointsSettingInfo.enableRewardAccordingBillAmount
                    }

                  )
                }
                label={t('Use for get Point')}
                subtitle={t(
                  'Determine the amount required to get the points.'
                )}
              />
              {pointsSettingInfo.enableRewardAccordingBillAmount && <GetLoyaltyTier />}
            </Box>
          </CustomTabPanel>
        </>
      )}
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => { }}>
          {t('Cancel')}
        </Button>
        <Button
          sx={{ px: 4 }}
          variant='contained'
          type='submit'
          disabled={isLoading}
          onClick={handleSave}
        >
          {t('Save')}
        </Button>
      </Box>
    </Grid>
  );
};
