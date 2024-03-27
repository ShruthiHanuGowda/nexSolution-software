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
import { FormLabel } from '@mui/material';

interface CollTypes {
  NormalCancellation: boolean;
  LateCancellation: boolean;
  NoShow: boolean;
}

export const Restrictions = () => {
  const theme = useTheme();
  const [editMode, setEditMode] = useState<boolean>(false);
  const [maxDays, setMaxDays] = useState<number>(0);
  const [collectionType, setCollectionType] = useState<CollTypes>({
    NormalCancellation: false,
    LateCancellation: false,
    NoShow: false,
  });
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
          Time Restrictions
        </Body2>
        {!editMode && <EditButton onClick={() => setEditMode(true)} />}
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          Set the maximum time in the future that appointments can be reserved
          through online booking and select the minimum time required prior to
          appointment availability that a time slot may be booked online.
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
              Maximum advance booking(days)
            </Body2>
            <InputText
              value={maxDays}
              onChange={(e) => setMaxDays(e.target.value)}
              size='small'
              placeholder='Enter a name'
            />
          </Grid>
          <Grid mt={3}>
            <FormLabel sx={{ marginBottom: '1rem', marginTop: '.4rem', color: 'black', fontWeight: 500, fontSize: '14px' }}>Minimum prior time required</FormLabel>
            <Select sx={{
              marginTop: '.4rem'
            }} value='15 minutes' fullWidth>
              {[
                { value: '15 minutes', lable: '15 minutes' },
                { value: '25 minutes', lable: '25 minutes' },
                { value: '35 minutes', lable: '35 minutes' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid mt={3} item>
            <Body2 fontSize={16} fontWeight={500} sx={{ color: '#5546A0', cursor: 'pointer' }}>
              Advanced options
            </Body2>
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
              Maximum advance booking(days)
            </Body2>
            <Body2 mt={1} fontSize={15} fontWeight={500}>
              90
            </Body2>
          </Grid>
          <Grid item mt={2}>
            <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
              Minimum prior time required
            </Body2>
            <Body2 mt={1} fontSize={15} fontWeight={500}>
              15 minutes
            </Body2>
          </Grid>
        </>
      }

    </Grid >
  )
} 