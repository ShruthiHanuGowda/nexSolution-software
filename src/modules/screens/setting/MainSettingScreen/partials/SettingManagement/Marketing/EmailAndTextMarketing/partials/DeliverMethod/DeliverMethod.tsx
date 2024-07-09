import React from 'react';
import { useTranslation } from 'react-i18next';
import RadioGroup from '@mui/material/RadioGroup';
import { useTheme } from '@mui/system';
import { FormikProps } from 'formik';
import { useAtom } from 'jotai';
import { CampaignFormValues } from 'types/Campaign/Campaign';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { FormControlLabel, Grid } from '@flyksoft/design/components/importer';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';
import ErrorTitle from '@flyksoft/modules/Components/ErrorTitle/ErrorTitle';

import { campaignFilterAtom } from '../../EmailAndTextMarketing';
interface NewCampaignProps {
  formik: FormikProps<CampaignFormValues>;
}
export const DeliveryMethod: React.FC<NewCampaignProps> = ({ formik }) => {
  const theme = useTheme();
  const { t } = useTranslation();
  const [campaignFilter, setCampaignFilter] = useAtom(campaignFilterAtom);
  function handleIncDecRadioChange(event: React.ChangeEvent<HTMLInputElement>) {
    formik.setFieldValue('deliveryMethod', event.target.value);
    setCampaignFilter((prevState) => {
      return {
        ...prevState,
        deliveryMethod: event.target.value,
      };
    });
  }
  return (
    <>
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
      >
        <Grid container justifyContent='space-between' alignItems='center'>
          <Body2 fontWeight={500} fontSize={14}>
            {t('Select Delivery Method')}
          </Body2>
        </Grid>
        <Grid item mt={2}>
          <RadioGroup
            aria-labelledby='demo-controlled-radio-buttons-group'
            name='controlled-radio-buttons-group'
            value={formik.values.deliveryMethod}
            onChange={handleIncDecRadioChange}
            sx={{
              display: 'flex',
              flexDirection: 'row',
              width: '100%',
              '.MuiFormControlLabel-root': {
                marginRight: 1,
                marginLeft: 1,
              },
            }}
          >
            <FormControlLabel
              value={'email'}
              control={<Radio />}
              label={t('Email')}
            />
            <FormControlLabel
              value={'text'}
              control={<Radio />}
              sx={{
                '&.MuiTypography-root': {
                  fontWeight: 500,
                },
                '.MuiFormControlLabel-root': {
                  marginRight: 1,
                  marginLeft: 1,
                },
              }}
              label={t('Text')}
            />
            <FormControlLabel
              value={'whatsApp'}
              control={<Radio />}
              sx={{
                '&.MuiTypography-root': {
                  fontWeight: 500,
                },
                '.MuiFormControlLabel-root': {
                  marginRight: 1,
                  marginLeft: 1,
                },
              }}
              label={t('WhatsApp')}
            />
          </RadioGroup>
        </Grid>
        {formik.errors.deliveryMethod && formik.touched.deliveryMethod && (
          <ErrorTitle>{formik.errors.deliveryMethod}</ErrorTitle>
        )}
      </Grid>
    </>
  );
};
