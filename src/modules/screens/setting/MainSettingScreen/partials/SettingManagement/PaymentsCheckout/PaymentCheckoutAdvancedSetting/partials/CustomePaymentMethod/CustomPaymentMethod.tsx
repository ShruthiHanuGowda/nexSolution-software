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
  updatePeymentMethod,
} from 'apis/settings/advanceSetting/advanceSettingApi';

import { Box, Button, Grid, InputText } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';

interface CustomPaymentMethodProps {
  data: getAdvancedSettingResult['paymentMethods'];
  advanceSettingRefetch: <TPageData>(
    options?: (RefetchOptions & RefetchQueryFilters<TPageData>) | undefined
  ) => Promise<QueryObserverResult<getAdvancedSettingResult, unknown>>;
}
export const CustomPaymentMethod: FC<CustomPaymentMethodProps> = ({
  data,
  advanceSettingRefetch,
}) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const [editMode, setEditMode] = useState<boolean>(false);
  const [paymentButton, setPaymentButton] = useState<string>('');
  useEffect(() => {
    if (data) {
      setPaymentButton(data);
    }
  }, [data]);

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
          {t('Custom Payment Methods')}
        </Body2>
        {!editMode && <EditButton onClick={() => setEditMode(true)} />}
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          {t(
            'Add custom payment buttons to the checkout in order to track additional payment types like Venmo or PayPal with reports. Separate each by a comma.'
          )}
        </Body2>
        {!editMode && (
          <>
            <Body2
              fontSize={16}
              fontWeight={600}
              sx={{ color: '#808080', mt: 3 }}
            >
              {t('Additional payment buttons')}
            </Body2>
            <Body2 mt={1} fontSize={15} fontWeight={500}>
              {paymentButton}
            </Body2>
          </>
        )}
      </Grid>
      {editMode ? (
        <Grid container direction='column'>
          <Grid item mt={3}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              {t('Additional payment buttons')}
            </Body2>
            <InputText
              value={paymentButton}
              onChange={(e) => setPaymentButton(e.target.value)}
              size='small'
              placeholder='Enter a name'
            />
          </Grid>
          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
            <Button variant='outlined' onClick={() => setEditMode(false)}>
              {t('Cancel')}
            </Button>
            <Button
              sx={{ px: 4 }}
              variant='contained'
              onClick={async () => {
                await updatePeymentMethod(paymentButton);
                advanceSettingRefetch();
                setEditMode(false);
              }}
            >
              {t('Save')}
            </Button>
          </Box>
        </Grid>
      ) : null}
    </Grid>
  );
};
