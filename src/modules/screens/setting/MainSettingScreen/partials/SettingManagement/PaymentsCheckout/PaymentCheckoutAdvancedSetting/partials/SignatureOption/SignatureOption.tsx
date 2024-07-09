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
  updatesignatureOptions,
} from 'apis/settings/advanceSetting/advanceSettingApi';

import { Grid } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { FormControlLabel, Switch } from '@flyksoft/design/components/importer';

interface SignatureOptionProps {
  data: getAdvancedSettingResult['signatureOptions'];
  advanceSettingRefetch: <TPageData>(
    options?: (RefetchOptions & RefetchQueryFilters<TPageData>) | undefined
  ) => Promise<QueryObserverResult<getAdvancedSettingResult, unknown>>;
}
export const SignatureOption: FC<SignatureOptionProps> = ({
  data,
  advanceSettingRefetch,
}) => {
  const theme = useTheme();
  const { t } = useTranslation();
  const [askForSignature, setAskForSignature] = useState<boolean>(false);
  useEffect(() => {
    if (data) {
      setAskForSignature(data.isActive);
    }
  }, [data]);

  const updateSignature = async (data: boolean) => {
    await updatesignatureOptions(!data);
    await advanceSettingRefetch();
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
          {t('Signature Options')}
        </Body2>
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          {t(
            'When enabled, customers will be asked for a signature during check out at a front desk display.'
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
                checked={askForSignature}
                onChange={() => {
                  setAskForSignature((prev) => {
                    updateSignature(!prev);
                    return !prev;
                  });
                }}
              />
            }
            label={t('Ask customers for a signature')}
          />
        </Grid>
      </Grid>
    </Grid>
  );
};
