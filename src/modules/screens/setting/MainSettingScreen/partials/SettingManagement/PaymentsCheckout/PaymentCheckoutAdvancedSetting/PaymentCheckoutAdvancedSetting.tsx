import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import { useGetAdvancedSetting } from 'apis/settings/advanceSetting/useAdvanceSettingApi.ts';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { Loading } from '@flyksoft/modules/Components/Share/Loading.tsx';

import { PaymentCheckoutSidebar } from '../PaymentCheckoutSidebar/PaymentCheckoutSidebar.tsx';

import { CheckPaymentsCalculator } from './partials/CheckCalculator/CheckCalculator.tsx';
import { CheckPayments } from './partials/CheckPayments/CheckPayments.tsx';
import { CustomPaymentMethod } from './partials/CustomePaymentMethod/CustomPaymentMethod.tsx';
import { EmployeeAssignment } from './partials/EmployeeAssignment/EmployeeAssignment.tsx';
import { SignatureOption } from './partials/SignatureOption/SignatureOption.tsx';
import { TipOptions } from './partials/TipOptions/TipOptions.tsx';
import { VatService } from './partials/vatService/vatService.tsx';

export const PaymentCheckoutAdvancedSetting = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const { t } = useTranslation();
  const {
    data: advanceSetting,
    isLoading,
    refetch: advanceSettingRefetch,
  } = useGetAdvancedSetting();

  useEffect(() => {
    console.log(advanceSetting);
  }, [advanceSetting]);
  if (isLoading) {
    <Loading />;
  }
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
            <PaymentCheckoutSidebar />
          </Grid>
        )}
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2} mb={5}>
          <Grid item mt={4}>
            <Body2 fontWeight={600} fontSize={20}>
              {t('Advanced Settings')}
            </Body2>
          </Grid>
          <Grid item mt={2}>
            <Body2
              fontWeight={600}
              fontSize={16}
              sx={{
                color: '#808080',
              }}
            >
              {t(
                'Make adjustments to the checkout and more advanced settings.'
              )}
            </Body2>
          </Grid>
          {advanceSetting && (
            <>
              <CustomPaymentMethod
                data={advanceSetting?.paymentMethods}
                advanceSettingRefetch={advanceSettingRefetch}
              />
              {/* <TipButtons data={advanceSetting?.tipButtons} advanceSettingRefetch={advanceSettingRefetch} /> */}
              <TipOptions
                data={advanceSetting?.tipOptions}
                advanceSettingRefetch={advanceSettingRefetch}
              />
              <VatService />
              <SignatureOption
                data={advanceSetting?.signatureOptions}
                advanceSettingRefetch={advanceSettingRefetch}
              />
              <CheckPaymentsCalculator
                data={advanceSetting?.calculatorForCash}
                advanceSettingRefetch={advanceSettingRefetch}
              />
              <CheckPayments
                data={advanceSetting?.checkPayments}
                advanceSettingRefetch={advanceSettingRefetch}
              />
              <EmployeeAssignment
                data={advanceSetting?.employeeAssignments}
                advanceSettingRefetch={advanceSettingRefetch}
              />
              {/* <ReceiptSetting /> */}
            </>
          )}
        </Grid>
      </Grid>
    </>
  );
};
