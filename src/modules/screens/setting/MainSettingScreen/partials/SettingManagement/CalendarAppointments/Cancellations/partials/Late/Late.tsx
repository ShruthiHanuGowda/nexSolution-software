import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FormLabel, Skeleton } from '@mui/material';
import { useTheme } from '@mui/system';
import { useEditBusinessLateCancellation } from 'apis/settings/CalendarAndAppointments/Branch/BranchApi';

import { MenuItem, Select } from '@flyksoft/design';
import { Button } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';

const LATE_CANCELLATION = [
  { value: 1, label: 'Up to 1 hour before' },
  { value: 2, label: 'Up to 2 hour before' },
  { value: 3, label: 'Up to 3 hour before' },
  { value: 4, label: 'Up to 4 hour before' },
  { value: 6, label: 'Up to 6 hour before' },
  { value: 12, label: 'Up to 12 hour before' },
  { value: 24, label: 'Up to 24 hour before' },
  { value: 48, label: 'Up to 48 hour before' },
  { value: 72, label: 'Up to 72 hour before' },
];
interface ILateProps {
  isLoading: boolean;
  late: number;
}

export const Late: React.FC<ILateProps> = (props) => {
  const theme = useTheme();
  const [editMode, setEditMode] = useState<boolean>(false);
  const [selfCancelation, setSelfCancelation] = useState<number>();
  const { t } = useTranslation();
  const { handleEditBusinessLateCancellation, isLoading, isSuccess } =
    useEditBusinessLateCancellation();

  const submitEditBusinessLateCancellation = () => {
    handleEditBusinessLateCancellation({
      lateCancellationDuration: selfCancelation,
    });
  };

  useEffect(() => {
    if (isSuccess) {
      setEditMode(false);
    }
  }, [isSuccess]);

  useEffect(() => {
    if (props?.late) {
      setSelfCancelation(props.late);
    }
  }, [props?.late]);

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
          {t('Late Cancellations')}
        </Body2>
        {!editMode && <EditButton onClick={() => setEditMode(true)} />}
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          {t(
            'Set the time after which the cancellation type will default to Late Cancellation when employees cancel an appointment. Changing this does not have any other effects.'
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
        {editMode ? (
          <Grid container direction={'column'} mt={2}>
            <FormLabel
              sx={{
                marginBottom: '1rem',
                color: 'black',
                fontWeight: 500,
                fontSize: '14px',
              }}
            >
              {t('Increments')}
            </FormLabel>
            <Select
              fullWidth
              value={selfCancelation}
              id='late cancellation select componnet'
              onChange={(e) => setSelfCancelation(e)}
            >
              {LATE_CANCELLATION.map((i) => (
                <MenuItem value={i.value}>{i.label}</MenuItem>
              ))}
            </Select>
            <Grid>
              <Box
                sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}
              >
                <Button variant='outlined' onClick={() => setEditMode(false)}>
                  {t('Cancel')}
                </Button>
                <Button
                  sx={{ px: 4 }}
                  variant='contained'
                  onClick={submitEditBusinessLateCancellation}
                  disabled={isLoading || props.isLoading}
                >
                  {t('Save')}
                </Button>
              </Box>
            </Grid>
          </Grid>
        ) : (
          <>
            {props.isLoading ? (
              <Skeleton />
            ) : (
              <Grid item mt={2}>
                <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
                  {t('Late Cancellation')}
                </Body2>
                <Body2 mt={1} fontSize={15} fontWeight={500}>
                  {`${t('within')} ${props.late} ${t('hours of the appointment')}`}
                </Body2>
              </Grid>
            )}
          </>
        )}
      </Grid>
    </Grid>
  );
};
