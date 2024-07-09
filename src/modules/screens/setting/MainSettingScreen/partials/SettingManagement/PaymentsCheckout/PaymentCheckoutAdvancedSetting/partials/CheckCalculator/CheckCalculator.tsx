import { FC, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  QueryObserverResult,
  RefetchOptions,
  RefetchQueryFilters,
} from 'react-query';
import { useTheme } from '@mui/system';
import {
  getAdvancedSettingResult,
  updatecalculatorForCash,
} from 'apis/settings/advanceSetting/advanceSettingApi';

import { Grid } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { FormControlLabel, Switch } from '@flyksoft/design/components/importer';

interface CheckPaymentsCalculatorProps {
  data: getAdvancedSettingResult['calculatorForCash'];
  advanceSettingRefetch: <TPageData>(
    options?: (RefetchOptions & RefetchQueryFilters<TPageData>) | undefined
  ) => Promise<QueryObserverResult<getAdvancedSettingResult, unknown>>;
}

export const CheckPaymentsCalculator: FC<CheckPaymentsCalculatorProps> = ({
  data,
  advanceSettingRefetch,
}) => {
  const theme = useTheme();
  const [cashPayment, setCashPayment] = useState<boolean>(false);
  const { t } = useTranslation();
  useEffect(() => {
    if (data) {
      setCashPayment(data.isActive);
    }
  }, [data]);

  const updateCheckPaymentsCalculator = async (data: boolean) => {
    await updatecalculatorForCash(!data);
    await advanceSettingRefetch();
  };
  return (
    <Grid
      item
      p={2}
      mb={2}
      lg={11}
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
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          {t('Change Calculator for Cash Payments')}
        </Body2>
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          {t(
            'Enable the toggle below to show a change calculator when taking cash payments.'
          )}
        </Body2>
      </Grid>
      <Grid container direction='column'>
        <Grid item mt={3}>
          <FormControlLabel
            sx={{
              marginTop: ' .5rem',
              '& .MuiTypography-root': {
                fontSize: '14px',
                fontWeight: 500,
              },
            }}
            control={
              <Switch
                sx={{ mr: 2 }}
                size='medium'
                checked={cashPayment}
                onChange={() =>
                  setCashPayment((prev) => {
                    updateCheckPaymentsCalculator(!prev);
                    return !prev;
                  })
                }
              />
            }
            label={t('Show change calculator')}
          />
        </Grid>
      </Grid>
    </Grid>
  );
};
