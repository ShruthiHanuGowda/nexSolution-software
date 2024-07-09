import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@mui/system';

import { Modal } from '@flyksoft/design';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';

import { SetModal } from './partials/SetModal/SetModal';

export const SetEmployee = () => {
  const theme = useTheme();
  const [open, setOpen] = useState<boolean>(false);
  const { t } = useTranslation();
  return (
    <Grid
      item
      p={2}
      lg={11}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '600px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
      }}
      direction='column'
      mt={4}
    >
      <Grid mt={2} container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          {t('Set employee to “Not Working”')}
        </Body2>
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          {t(
            'This tool allows you to set specific employees to “not working” for a single day or custom date range. This can be helpful when the business is closed for the holidays, employees take vacation, or other times when you need to schedule multiple days off at once.'
          )}
        </Body2>
      </Grid>
      <Grid item mt={2}>
        <Body2
          onClick={() => setOpen(true)}
          sx={{
            color: '#5546A0',
            borderBottom: '1px solid #5546A0',
            width: 'fit-content',
            cursor: 'pointer',
          }}
          fontSize={14}
          fontWeight={500}
        >
          {t('Use the set employee to “Not Working” tool')}
        </Body2>
      </Grid>
      <Modal open={open} onClose={() => setOpen(false)}>
        <SetModal onClose={() => setOpen(false)} />
      </Modal>
    </Grid>
  );
};
