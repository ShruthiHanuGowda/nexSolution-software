import { useState } from 'react'
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useTheme } from '@mui/system';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';
import {
  InputText,
  Select,
  MenuItem,
  Button,
  Box,
  Grid
} from '@flyksoft/design/components';


export const TipButtons = () => {
  const theme = useTheme();
  const [editMode, setEditMode] = useState<boolean>(false);
  const [tipButton, setTipButton] = useState<string>('18.20.22');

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
          Tip Buttons
        </Body2>
        {!editMode && <EditButton onClick={() => setEditMode(true)} />}
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          Enter the tip buttons that appear on the payments screen of the Flyksoft
          checkout, separated by a comma.
        </Body2>
      </Grid>
      {editMode ?
        <Grid container direction="column">
          <Grid item mt={3}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Tip buttons(%)
            </Body2>
            <InputText
              value={tipButton}
              onChange={(e) => setTipButton(e.target.value)}
              size='small'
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
        <Grid mt={3} item>
          <Body2 fontWeight={600} fontSize={16} sx={{ color: '#808080' }}>
            Tip Buttons(%)
          </Body2>
          <Body2 mt={2} fontWeight={500} fontSize={15}>
            18.20.22
          </Body2>
        </Grid>
      }
    </Grid >
  )
} 