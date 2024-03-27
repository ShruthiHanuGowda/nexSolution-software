import { useState } from 'react'
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useTheme } from '@mui/system';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';
import {
  InputText,
  Button,
  Box,
  Grid
} from '@flyksoft/design/components';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Switch } from '@flyksoft/design/components/importer';

export const CollectPhoto = () => {
  const theme = useTheme();
  const [editMode, setEditMode] = useState<boolean>(false);
  const [prompt, setPrompt] = useState<string>('Please share any reference or inspiration photos that are relevant to your appointment.');
  const [enable, setEnable] = useState<boolean>(false);

  return (
    <Grid
      item
      p={2}
      mb={2}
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
          Collect photos during booking
        </Body2>
        {!editMode && <EditButton onClick={() => setEditMode(true)} />}
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          After a successful online booking, customers will be asked to upload up
          to 3 photos that are then attached to their appointment. This part is
          optional, and won't block customers from completing their booking.
        </Body2>
      </Grid>
      {editMode ?
        <Grid container direction="column">
          <Grid mt={3}>
            <FormControlLabel
              sx={{
                marginTop: ' .5rem',
                '& .MuiTypography-root': {
                  fontSize: '20px',
                  fontWeight: 600,
                },
              }}
              control={
                <Switch
                  defaultChecked={true}
                  sx={{ mr: 2 }}
                  size='medium'
                  checked={enable}
                  onChange={() => setEnable(!enable)}
                />
              }
              label='Enabled'
            />
          </Grid>
          <Grid item mt={3}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Photo upload prompt
            </Body2>
            <InputText
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              size='small'
              multiline
              rows={2}
              placeholder='Enter a name'
            />
          </Grid>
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
              Enable
            </Body2>
            <Body2 mt={1} fontSize={15} fontWeight={500}>
              No
            </Body2>
          </Grid>
          <Grid item mt={2}>
            <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
              Photo upload prompt
            </Body2>
            <Body2 mt={1} fontSize={15} fontWeight={500}>
              Please share any reference or inspiration photos that are relevant
              to your appointment.
            </Body2>
          </Grid>
        </>
      }

    </Grid >
  )
} 