import React from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@mui/system';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
export const MatchCustomer = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  function handleIncDecRadioChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) { }
  return (
    <>
      <Grid
        item
        p={2}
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
      >
        <Grid container justifyContent='space-between' alignItems='center'>
          <Body2 fontWeight={500} fontSize={14}>
            {t('No customers match your filters right now.')}
          </Body2>
        </Grid>
        <Grid item>
          <Body2
            sx={{
              color: '#808080',
            }}
            fontWeight={500}
            fontSize={14}
          >
            {t('Only customers eligible for marketing emails are included.')}
          </Body2>
        </Grid>
      </Grid>
    </>
  );
};
