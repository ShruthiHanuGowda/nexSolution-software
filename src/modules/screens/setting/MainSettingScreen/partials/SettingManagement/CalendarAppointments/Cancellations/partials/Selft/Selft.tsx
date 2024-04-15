import { useState } from 'react'
import { Grid, Box } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useTheme } from '@mui/system';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';
import {
  MenuItem,
  Select,
} from '@flyksoft/design';
import { FormLabel } from '@mui/material';
import {
  Button,
} from '@flyksoft/design/components';

export const Self = () => {
  const theme = useTheme();
  const [editMode, setEditMode] = useState<boolean>(false);
  const [selfCancelation, setSelfCancelation] = useState<string>("Only within 15 minutes of booking online");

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
          Self-Cancellations
        </Body2>
        {!editMode && <EditButton onClick={() => setEditMode(true)} />}
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          Allow customers to cancel their appointment themselves using a link in
          automated emails and text messages. Self-cancellations are allowed up
          to the selected number of hours before the appointment time. After that
          time they will be prompted to call the business instead.
        </Body2>
      </Grid>
      <Grid
        mt={2}
        item
        sx={{ display: 'flex', justifyContent: "flex-start", flexDirection: 'column' }}>
        {editMode ?
          <Grid container direction={"column"} mt={2}>
            <FormLabel sx={{ marginBottom: '1rem', color: 'black', fontWeight: 500, fontSize: '14px' }}>Increments</FormLabel>
            <Select
              fullWidth
              value={selfCancelation}
              id='gender'
              onChange={(e) => setSelfCancelation(e)}
            >
              {[
                { value: 'Up to 1 hour before', label: 'Up to 1 hour before' },
                { value: 'Up to 2 hour before', label: 'Up to 2 hour before' },
                { value: 'Up to 3 hour before', label: 'Up to 3 hour before' },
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
          </Grid>
          :
          <Grid item mt={2}>
            <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
              Week starts on
            </Body2>
            <Body2 mt={1} fontSize={15} fontWeight={500}>
              Only within 15 minutes of booking online
            </Body2>
          </Grid>

        }
      </Grid>
    </Grid>
  )
}