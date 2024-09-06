import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@mui/system';
import { FormikProps } from 'formik';
import { CampaignFormValues } from 'types/Campaign/Campaign';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import ErrorTitle from '@flyksoft/modules/Components/ErrorTitle/ErrorTitle';
import { customerQuerySearch } from '@flyksoft/modules/screens/customer/MainCustomerScreen/partials/TableSearchAndFilter/partials';
import { useAtomValue } from 'jotai';
import { useGetFilteredCustomer } from 'apis/Customer/customerApi';
interface NewCampaignProps {
  formik: FormikProps<CampaignFormValues>;
}

export const NewCampaign: React.FC<NewCampaignProps> = ({ formik, edit }) => {
  const theme = useTheme();
  const [advancedOpt, setAdvancedOpt] = useState<boolean>(false);
  const { t } = useTranslation();

  const filter = useAtomValue(customerQuerySearch);
  const { data: customers } = useGetFilteredCustomer(filter);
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
        mt={2}
      >
        <Grid container justifyContent='space-between' alignItems='center'>
          <Body2 fontWeight={600} fontSize={20}>
            {edit ? formik.values.name : t('New Campaign')}
          </Body2>
        </Grid>
        <Grid mt={3} container direction='column'>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            {t('Campaign Name')}
          </Body2>
          <InputText
            size='small'
            placeholder={t('Enter campaign name')}
            value={formik.values.name}
            id='name'
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.errors.name && formik.touched.name && (
            <ErrorTitle>{formik.errors.name}</ErrorTitle>
          )}
        </Grid>
        <Grid mt={3} container direction='column'>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            {t('Subject line')}
          </Body2>
          <InputText
            size='small'
            placeholder={t('Enter a subject line')}
            value={formik.values.subject}
            id='subject'
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.errors.subject && formik.touched.subject && (
            <ErrorTitle>{formik.errors.subject}</ErrorTitle>
          )}
        </Grid>
        <Grid item mt={2}>
          {!advancedOpt ? (
            <Body2
              onClick={() => setAdvancedOpt(true)}
              fontSize={16}
              fontWeight={500}
              sx={{
                color: '#5546A0',
                cursort: 'pointer',
              }}
            >
              {t('Advanced Option')}
            </Body2>
          ) : (
            <>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={1}
              >
                {t('Preview Text')}
              </Body2>
              <InputText
                size='small'
                placeholder={t('Enter a preview text')}
                value={formik.values.preview}
                id='preview'
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.errors.preview && formik.touched.preview && (
                <ErrorTitle>{formik.errors.preview}</ErrorTitle>
              )}
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mt={1}
              >
                {t(
                  'The text will appear in the email preview after the subject line.'
                )}
              </Body2>
            </>
          )}
        </Grid>
      </Grid>
    </>
  );
};
