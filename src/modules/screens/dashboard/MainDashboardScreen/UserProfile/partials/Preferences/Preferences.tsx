import { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components';
import { useTheme } from '@mui/material';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';
import {
  Body2,
  Box,
  MenuItem,
  Select,
} from '@flyksoft/design/components';

export const Preferences = () => {
  const theme = useTheme();
  const [change, setChange] = useState(false);
  return (
    <Grid
      item
      p={5}
      mb={2}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '650px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
      }}
      direction='column'
      mt={2}
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          Preferences
        </Body2>
        <EditButton onClick={() => setChange(true)} />
      </Grid>
      <Grid mt={2} item>
        {change ?
          <Box>
            <Body2 fontSize={16} sx={{
              color: '#808080'
            }}>
              Please note: the settings here apply to you only and do not affect other users
              of Admin Name
            </Body2>
            <Body2 mt={4} mb={1}>
              Sort customer list by
            </Body2>
            <Select
              onChange={(value) => {
                console.log('value: ', value)
              }}
              defaultValue='Recently Updated'
              fullWidth
            >
              {[
                { value: 'Alphabetical', lable: 'Alphabetical' },
                { value: 'Recently Updated', lable: 'Recently Updated' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button variant='outlined' onClick={() => setChange(false)}>
                Cancel
              </Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
                onClick={() => setChange(false)}
              >
                Save
              </Button>
            </Box>
          </Box>
          : <Body2 fontSize={16} sx={{
            color: '#808080'
          }}>
            Please note: the settings here apply to you only and do not affect other users
            of Admin Name
          </Body2>}
      </Grid>
    </Grid>
  )
}