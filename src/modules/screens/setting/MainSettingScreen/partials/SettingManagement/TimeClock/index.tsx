import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { Body2 } from '@flyksoft/design/components';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { ROUTES } from '@flyksoft/routes/router';

import { TimeClockClockedIn } from './partials/TimeClockClockedIn';
import { TimeClockClockedOut } from './partials/TimeClockClockedOut';
import { TimeClockClockIn } from './partials/TimeClockClockIn';
import { TimeClockClockOut } from './partials/TimeClockClockOut';
import { TimeClockInfoGetter } from './partials/TimeClockInfoGetter';

type TClockedIn = {
  type: 'clockedIn' | 'clockedOut';
  time: string;
};

type TimeClockProps =
  | {
    type: 'pin' | 'clockIn' | 'clockOut';
  }
  | TClockedIn;

const TimeClock = () => {
  const [step, setStep] = useState<TimeClockProps>({ type: 'pin' });

  const { t } = useTranslation();
  return (
    <Grid
      container
      sx={{
        border: (theme) => `2px solid ${theme.palette.grey[300]}`,
        borderRadius: (theme) => theme.spacing(4.5),
        boxShadow: (theme) => theme.shadows[11],
        backgroundColor: (theme) => theme.palette.grey[100],
        overflow: 'hidden',
        mr: { lg: 3, xs: 2 },
        ml: { lg: 3, xs: 2 },
        width: 'auto',
        height: '100%',
        justifyContent: {
          xs: 'center',
          lg: 'start',
        },
        alignItems: 'center',
      }}
    >
      <Grid
        item
        lg={12}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'start',
          alignItems: 'center',
        }}
      >
        <Box>
          <Box>
            {step.type === 'pin' && (
              <TimeClockInfoGetter
                handleNext={(next) => setStep({ type: next })}
              />
            )}
            {step.type === 'clockIn' && (
              <TimeClockClockIn
                handleNext={(time: string) =>
                  setStep({ type: 'clockedIn', time })
                }
              />
            )}
            {step.type === 'clockedIn' && (
              <TimeClockClockedIn
                time={step.time}
                handleNext={() => setStep({ type: 'pin' })}
              />
            )}
            {step.type === 'clockOut' && (
              <TimeClockClockOut
                handleNext={(time) => setStep({ type: 'clockedOut', time })}
                onBack={() => setStep({ type: 'pin' })}
              />
            )}
            {step.type === 'clockedOut' && (
              <TimeClockClockedOut
                time={step.time}
                handleNext={() => setStep({ type: 'pin' })}
              />
            )}
          </Box>
          <Link to={ROUTES.SETTING_TIME_CLOCK_TABLE.main.href}>
            <Body2
              sx={{
                color: '#5546A0',
                borderBottom: '1px solid #5546A0',
                textAlign: 'start',
                display: 'inline-block',
                cursor: 'pointer',
              }}
              mt={2}
            >
              {t('Manage Time Cards')}
            </Body2>
          </Link>
        </Box>
      </Grid>
    </Grid>
  );
};
export default TimeClock