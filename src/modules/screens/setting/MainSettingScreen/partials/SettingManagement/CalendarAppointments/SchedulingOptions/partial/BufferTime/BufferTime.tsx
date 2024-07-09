import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Skeleton } from '@mui/material';
import { useTheme } from '@mui/system';
import { useEditBusinessBufferTime } from 'apis/settings/CalendarAndAppointments/Branch/BranchApi';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  FormControlLabel,
  Grid,
  Switch,
} from '@flyksoft/design/components/importer';
interface IBufferTime {
  isLoading: boolean;
  bufferTime: { isActive: boolean; showOnCalendar: boolean };
}

export const BufferTime: React.FC<IBufferTime> = (props) => {
  const { t } = useTranslation();

  const theme = useTheme();
  const [enableBuffer, setEnableBuffer] = useState<boolean>(false);
  const [showBufferTime, setShowBufferTime] = useState<boolean>(false);

  const { handleEditBusinessBufferTime, isLoading, isSuccess } =
    useEditBusinessBufferTime();

  useEffect(() => {
    handleEditBusinessBufferTime({
      isActive: enableBuffer,
      showOnCalendar: showBufferTime,
    });
  }, [enableBuffer, showBufferTime]);

  useEffect(() => {
    if (props?.bufferTime) {
      setEnableBuffer(props.bufferTime.isActive);
      setShowBufferTime(props.bufferTime.showOnCalendar);
    }
  }, [props?.bufferTime]);

  return (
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
      mt={4}
    >
      <Grid mt={2} container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          {t('Buffer Time')}
        </Body2>
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          {t(
            'When enabled, additional buffer time can be added before or after services. This is useful for preparation or cleanup time and allows you to block the service provider for a longer period of time without changing the duration of the service itself.'
          )}
        </Body2>
      </Grid>
      <Grid
        mt={2}
        item
        sx={{
          display: 'flex',
          justifyContent: 'flex-start',
          flexDirection: 'column',
        }}
      >
        {props.isLoading ? (
          <Skeleton />
        ) : (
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
                defaultChecked={true}
                sx={{ mr: 2 }}
                size='medium'
                checked={enableBuffer}
                onChange={() => setEnableBuffer(!enableBuffer)}
                disabled={isLoading}
              />
            }
            label={t('Enable buffer time')}
          />
        )}
        {enableBuffer && (
          <FormControlLabel
            sx={{
              marginTop: '.5rem',
              '& .MuiTypography-root': {
                fontSize: '14px',
                fontWeight: 500,
              },
            }}
            control={
              <Switch
                defaultChecked={true}
                sx={{ mr: 2 }}
                size='medium'
                checked={showBufferTime}
                onChange={() => setShowBufferTime(!showBufferTime)}
                disabled={isLoading}
              />
            }
            label={t('Show buffer time on the calendar')}
          />
        )}
      </Grid>
    </Grid>
  );
};
