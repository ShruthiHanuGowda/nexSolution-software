import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Skeleton } from '@mui/material';
import { useTheme } from '@mui/system';
import { useEditBusinessProcessingAndFinishingTime } from 'apis/settings/CalendarAndAppointments/Branch/BranchApi';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  FormControlLabel,
  Grid,
  Switch,
} from '@flyksoft/design/components/importer';
interface IPFTime {
  isLoading: boolean;
  processingAndFinishingTime: boolean;
}

export const PFTime: React.FC<IPFTime> = (props) => {
  const { t } = useTranslation();

  const theme = useTheme();
  const [enableProcessing, setEnableProcessing] = useState<boolean>(false);

  const { handleEditBusinessProcessingAndFinishingTime, isLoading, isSuccess } =
    useEditBusinessProcessingAndFinishingTime();

  useEffect(() => {
    handleEditBusinessProcessingAndFinishingTime({
      processingAndFinishingTime: enableProcessing,
    });
  }, [enableProcessing]);

  useEffect(() => {
    if (props.processingAndFinishingTime) {
      setEnableProcessing(props?.processingAndFinishingTime);
    }
  }, [props?.processingAndFinishingTime]);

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
          {t('Processing & Finishing Time')}
        </Body2>
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          {t(
            'Processing time is typically used in hair salons for color processing. It represents time where the client is occupied but the service provider can be booked for other services at the same time. It is usually followed by Finishing Time at the end of the service.'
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
                checked={enableProcessing}
                onChange={() => setEnableProcessing(!enableProcessing)}
                disabled={isLoading}
              />
            }
            label={t('Enable processing and finishing time')}
          />
        )}
      </Grid>
    </Grid>
  );
};
