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
  updatetipOptions,
} from 'apis/settings/advanceSetting/advanceSettingApi';

import { Grid } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { FormControlLabel, Switch } from '@flyksoft/design/components/importer';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';

interface TipOptionsProps {
  data: getAdvancedSettingResult['tipOptions'];
  advanceSettingRefetch: <TPageData>(
    options?: (RefetchOptions & RefetchQueryFilters<TPageData>) | undefined
  ) => Promise<QueryObserverResult<getAdvancedSettingResult, unknown>>;
}
export const TipOptions: FC<TipOptionsProps> = ({
  data,
  advanceSettingRefetch,
}) => {
  const theme = useTheme();
  const { t } = useTranslation();
  const [askForTip, setAskForTip] = useState<boolean>(false);
  const [askForTipOnProduct, setAskForTipOnProduct] = useState<boolean>(false);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (data) {
      setAskForTip(data.isActive);
      setAskForTipOnProduct(data.onlyContainProducts);
    }
  }, [data]);

  const updateDate = async (
    askForTiptemp: boolean,
    askForTipOnProducttemp: boolean
  ) => {
    await updatetipOptions({
      isActive: askForTiptemp,
      onlyContainProducts: askForTipOnProducttemp,
    });
    await advanceSettingRefetch();
    setLoading(false);
  };

  return (
    <Grid
      item
      p={'32px'}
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
          {t('Tip Options')}
        </Body2>
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          {t(
            'When enabled, Customers will be asked for a tip during self check out and when checking out at a front desk display.'
          )}
        </Body2>
      </Grid>
      {loading ? (
        <Loading />
      ) : (
        <>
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
                    checked={askForTip}
                    onChange={() => {
                      setAskForTip((prev) => {
                        setLoading(true);
                        updateDate(!prev, askForTipOnProduct);
                        return !prev;
                      });
                    }}
                  />
                }
                label={t('Ask customers for tip')}
              />
            </Grid>
            <Grid item mt={1}>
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
                    checked={askForTipOnProduct}
                    onChange={() => {
                      setAskForTipOnProduct((prev) => {
                        setLoading(true);
                        updateDate(askForTip, !prev);
                        return !prev;
                      });
                    }}
                  />
                }
                label={t(
                  'Ask Customers for tip on sales that only contain products'
                )}
              />
            </Grid>
          </Grid>
        </>
      )}
    </Grid>
  );
};
