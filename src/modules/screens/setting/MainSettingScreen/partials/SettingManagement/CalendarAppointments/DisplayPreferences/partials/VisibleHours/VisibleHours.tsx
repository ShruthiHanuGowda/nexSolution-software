import { useState } from 'react';
import { FormLabel } from '@mui/material';
import { useTheme } from '@mui/system';

import { MenuItem, Select } from '@flyksoft/design';
import { Button } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';

export const VisiblityHours = (props) => {
  const [editMode, setEditMode] = useState<boolean>(false);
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
          Visible Hours
        </Body2>
        {!editMode && <EditButton onClick={() => setEditMode(true)} />}
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          Select the hours that are visible on the calendar. These hours are
          usually different from business hours and only determine when your
          calendar starts and ends.
        </Body2>
      </Grid>
      {editMode ? (
        <Grid container direction={'column'}>
          <Grid
            mt={2}
            item
            sx={{
              display: 'flex',
              justifyContent: 'flex-start',
              flexDirection: 'row',
            }}
          >
            <Box>
              <FormLabel
                sx={{
                  marginBottom: '1rem',
                  color: 'black',
                  fontWeight: 500,
                  fontSize: '14px',
                }}
              >
                From
              </FormLabel>
              <Select
                sx={{ width: '200px', marginRight: '1rem', marginTop: '.4rem' }}
                value='8:00 AM'
                fullWidth
              >
                {[
                  { value: '9:00 AM', lable: '9:00 AM' },
                  { value: '10:00 AM', lable: '10:00 AM' },
                ].map((i) => (
                  <MenuItem value={i.value}>{i.lable}</MenuItem>
                ))}
              </Select>
            </Box>
            <Box>
              <FormLabel
                sx={{
                  marginBottom: '1rem',
                  marginTop: '.4rem',
                  color: 'black',
                  fontWeight: 500,
                  fontSize: '14px',
                }}
              >
                Until
              </FormLabel>
              <Select
                sx={{
                  width: '200px',
                  marginTop: '.4rem',
                }}
                value='11:00 PM'
                fullWidth
              >
                {[
                  { value: '9:00 AM', lable: '9:00 AM' },
                  { value: '10:00 AM', lable: '10:00 AM' },
                ].map((i) => (
                  <MenuItem value={i.value}>{i.lable}</MenuItem>
                ))}
              </Select>
            </Box>
          </Grid>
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
      ) : (
        <Grid item mt={2}>
          <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
            Visible Hours
          </Body2>
          {props?.visibleHours?.map((vHour) => {
            return (
              <Body2 mt={1} fontSize={15} fontWeight={500}>
                {`${vHour.startAt} - ${vHour.endAt}`}
              </Body2>
            );
          })}
        </Grid>
      )}
    </Grid>
  );
};
