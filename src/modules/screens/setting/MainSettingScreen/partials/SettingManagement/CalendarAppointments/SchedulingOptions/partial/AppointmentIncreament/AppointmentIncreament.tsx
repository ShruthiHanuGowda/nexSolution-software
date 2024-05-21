import React, { useEffect, useState } from 'react';
import { FormLabel, Skeleton } from '@mui/material';
import { useTheme } from '@mui/system';
import { useEditBusinessCalendarTimeSize } from 'apis/settings/CalendarAndAppointments/Branch/BranchApi';

import { MenuItem, Select } from '@flyksoft/design';
import { Button } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';

const TIMES = [
  { value: 5, label: '5 minutes' },
  { value: 10, label: '10 minutes' },
  { value: 15, label: '15 minutes' },
  { value: 20, label: '20 minutes' },
  { value: 25, label: '25 minutes' },
];
interface IAppointmentIncreament {
  isLoading: boolean;
  calendarTimeSize: number;
}

export const AppointmentIncreament: React.FC<IAppointmentIncreament> = (
  props
) => {
  const [editMode, setEditMode] = useState<boolean>(false);
  const [increament, setIncreament] = useState<number>();
  const theme = useTheme();
  const { handleEditBusinessCalendarTimeSize, isLoading, isSuccess } =
    useEditBusinessCalendarTimeSize();
  const submitEditBusinessCalendarTimeSize = () => {
    handleEditBusinessCalendarTimeSize({ calendarTimeSize: increament });
  };
  useEffect(() => {
    if (props?.calendarTimeSize) setIncreament(props.calendarTimeSize);
  }, [props?.calendarTimeSize]);
  useEffect(() => {
    if (isSuccess) {
      setEditMode(false);
    }
  }, [isSuccess]);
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
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          Appointment Increments
        </Body2>
        {!editMode && <EditButton onClick={() => setEditMode(true)} />}
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          Select the increments at which appointments can be booked and service
          durations set.
        </Body2>
      </Grid>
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
            Increments
          </FormLabel>
          <Select
            fullWidth
            value={increament}
            id='increment'
            onChange={(e) => setIncreament(parseInt(e))}
          >
            {TIMES.map((i) => (
              <MenuItem value={i.value}>{i.label}</MenuItem>
            ))}
          </Select>
          <Grid>
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button variant='outlined' onClick={() => setEditMode(false)}>
                Cancel
              </Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
                disabled={isLoading || props.isLoading}
                onClick={submitEditBusinessCalendarTimeSize}
              >
                Save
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
                Increament
              </Body2>
              <Body2 mt={1} fontSize={15} fontWeight={500}>
                {props.calendarTimeSize} minutes
              </Body2>
            </Grid>
          )}
        </>
      )}
    </Grid>
  );
};
