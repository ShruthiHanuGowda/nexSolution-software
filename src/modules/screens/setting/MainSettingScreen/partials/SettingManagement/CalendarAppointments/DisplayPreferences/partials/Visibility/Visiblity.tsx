import { useState } from 'react'
import { Grid, Box } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useTheme } from '@mui/system';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Switch } from '@flyksoft/design/components/importer';
import {
  Button,
} from '@flyksoft/design/components';

interface CollTypes {
  NormalCancellation: boolean;
  LateCancellation: boolean;
  NoShow: boolean;
}

export const Visiblity = () => {
  const theme = useTheme();
  const [editMode, setEditMode] = useState<boolean>(false);
  const [collectionType, setCollectionType] = useState<CollTypes>({
    NormalCancellation: false,
    LateCancellation: false,
    NoShow: false,
  });
  return (
    <Grid
      item
      p={2}
      mb={10}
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
          Visibility of Canceled Appointments
        </Body2>
        {!editMode && <EditButton onClick={() => setEditMode(true)} />}
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          Usually when appointments are canceled, they are no longer visible on
          the calendar. Select the types of cancellations you would still like to see
          as "Canceled" on the calendar.
        </Body2>
      </Grid>
      {editMode ?

        <Grid container direction="column">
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
                checked={collectionType.NormalCancellation}
                onChange={() => setCollectionType((prevState) => ({ ...prevState, NormalCancellation: !collectionType.NormalCancellation }))}
              />
            }
            label='Normal Cancellation'
          />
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
                checked={collectionType.LateCancellation}
                onChange={() => setCollectionType((prevState) => ({ ...prevState, LateCancellation: !collectionType.LateCancellation }))}
              />
            }
            label='Late Cancellation'
          />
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
                checked={collectionType.NoShow}
                onChange={() => setCollectionType((prevState) => ({ ...prevState, NoShow: !collectionType.NoShow }))}
              />
            }
            label='No Show'
          />
          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
            <Button variant='outlined' onClick={() => setEditMode(false)}>
              Cancel
            </Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
              onClick={() => setEditMode(false)}
            >
              Save
            </Button>
          </Box>
        </Grid>
        :
        <>
          <Grid item mt={2}>
            <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
              Visible on calendar
            </Body2>
            <Body2 mt={1} fontSize={15} fontWeight={500}>
              Late Cancellation, No Show
            </Body2>
          </Grid>
          <Grid item mt={2}>
            <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
              Visible on calendar
            </Body2>
            <Body2 mt={1} fontSize={15} fontWeight={500}>
              Normal Cancellation
            </Body2>
          </Grid>
        </>
      }

    </Grid>
  )
} 