import { useState } from 'react'
import { Grid, Box } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useTheme } from '@mui/system';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';
import {
  Button,
} from '@flyksoft/design/components';
import {
  MenuItem,
  Select,
} from '@flyksoft/design';
import { FormLabel } from '@mui/material';

export const AppointmentIncreament = () => {
  const [editMode, setEditMode] = useState<boolean>(false);
  const [increament, setIncreament] = useState<string>('15 minutes');
  const theme = useTheme();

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
      {
        editMode ?
          <Grid container direction={"column"} mt={2}>
            <FormLabel sx={{ marginBottom: '1rem', color: 'black', fontWeight: 500, fontSize: '14px' }}>Increments</FormLabel>
            <Select
              fullWidth
              value={increament}
              id='gender'
              onChange={(e) => setIncreament(e)}
            >
              {[
                { value: '15 minutes', label: '15 minutes' },
                { value: '25 minutes', label: '25 minutes' },
              ].map((i) => (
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
                >
                  Save
                </Button>
              </Box>
            </Grid>
          </Grid> : <Grid item mt={2}>
            <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
              Increament
            </Body2>
            <Body2 mt={1} fontSize={15} fontWeight={500}>
              15 minutes
            </Body2>
          </Grid>
      }
    </Grid >
  )
}