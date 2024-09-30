import { useSubmitClock } from 'apis/settings/timeClockApis';
import { useAtomValue } from 'jotai';
import { FunctionComponent } from 'react';
import { useNavigate } from 'react-router-dom';
import { timeClockCheckInDetailsAtom } from 'store/jotai/timeClock';

import { Body2, Button } from '@flyksoft/design/components';
import { Box, Grid } from '@flyksoft/design/components/importer';
import moment from 'moment';

interface Props {
  handleNext: (time: string) => void;
  onBack: () => void;
}
export const TimeClockClockOut: FunctionComponent<Props> = ({
  handleNext,
  onBack,
}) => {
  const { submitClock, isLoading } = useSubmitClock();
  const checkInDetails = useAtomValue(timeClockCheckInDetailsAtom);
  const navigate = useNavigate();

  const handleClockOut = async () => {
    try {
      const time = new Date().toISOString();
      await submitClock({
        employee: checkInDetails!.id,
        pin: checkInDetails!.pin,
        time,
      });
      handleNext(time);
      navigate('/en/setting/');
    } catch (e) {
      console.log(e);
    }
  };
  return (
    <Grid
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        backgroundColor: (theme) => theme.palette.background.paper,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        minWidth: '550px',
        minHeight: '250px',
      }}
      p={2}
      mt={2}
      onClick={() => console.log('')}
    >
      <Body2 p={2} fontSize={20} fontWeight={600}>
        Hello, {checkInDetails!.name}!
      </Body2>
      <Box
        sx={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          margin: '0rem 1rem',
        }}
      >
        <Body2 mb={2}>
          You're clocked in since {moment(checkInDetails!.clockInTime).format('hh:mm A')}
        </Body2>
        <Box
          mt={4}
          sx={{
            width: '330px',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-around',
          }}
        >
          <Button
            sx={{
              borderRadius: '8px', // Changed to a fixed value
              backgroundColor: (theme) => theme.palette.background.paper,
              border: (theme) =>
                `1px solid ${theme.palette.grey[400]} !important`,
              color: 'black !important',
              p: 1,
              py: 1,
              pl: 2,
              pr: 2,
              fontSize: '16px !important',
              width: '150px',
            }}
            variant='outlined'
            size='small'
            onClick={() => onBack()}
          >
            Back
          </Button>
          <Button
            sx={{
              borderRadius: '4px', // Changed to match the 'Back' button
              p: 0.5,
              py: 1.2,
              mt: 0,
              fontSize: '14px !important',
              width: '150px',
            }}
            disabled={isLoading}
            variant='contained'
            size='small'
            onClick={handleClockOut}
          >
            Clock out
          </Button>
        </Box>
      </Box>
    </Grid>
  );
};
