import { FunctionComponent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useGetTimeClockCheckPin } from 'apis/settings/timeClockApis';

import { Body2, Button, InputText } from '@flyksoft/design/components';
import { Box, Grid } from '@flyksoft/design/components/importer';

interface Props {
  handleNext: (next: 'clockIn' | 'clockOut') => void;
}

export const TimeClockInfoGetter: FunctionComponent<Props> = ({
  handleNext,
}) => {
  const { checkPin, error, isLoading, isError } = useGetTimeClockCheckPin();
  const [pin, setPin] = useState('');
  const { t } = useTranslation();
  const handleCheckPin = async () => {
    const pinCheckResponse = await checkPin(pin);
    if (pinCheckResponse) {
      if (pinCheckResponse.haveCheckIn) {
        handleNext('clockOut');
      } else {
        handleNext('clockIn');
      }
    }
  };

  return (
    <Grid
      component='form'
      onSubmit={(e) => e.preventDefault()}
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        backgroundColor: (theme) => theme.palette.background.paper,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        minWidth: '350px',
        minHeight: '250px',
      }}
      p={2}
      mt={2}
      onClick={() => console.log()}
    >
      <Body2 p={2} fontSize={20} fontWeight={600}>
        {t('Clock In/ Clock Out')}
      </Body2>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          margin: '0rem 5rem',
        }}
      >
        <InputText
          sx={{ margin: '1rem 5rem', marginBottom: '2rem' }}
          size='small'
          placeholder={t('Enter your pin')}
          value={pin}
          error={isError}
          type='number'
          helperText={isError && error}
          onChange={(e) => setPin(e.target.value)}
        />
        <Button
          sx={{
            borderRadius: (theme) => theme.spacing(1.5),
            p: 0.5,
            py: 1.2,
            mt: 0,
            mb: 3,
            fontSize: '14px !important',
          }}
          type='submit'
          variant='contained'
          size='small'
          fullWidth
          disabled={isLoading}
          onClick={handleCheckPin}
        >
          {t('Next')}
        </Button>
      </Box>
    </Grid>
  );
};
