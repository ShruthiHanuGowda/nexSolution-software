import { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import useMediaQuery from '@mui/material/useMediaQuery';
import { BusinessSetupSideBar } from '../../../BusinessSetupSideBar/BusinessSetupSideBar';
import { useTheme } from '@mui/system';
import { useNavigate } from 'react-router-dom';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { Box } from '@flyksoft/design/components/importer';
import { InputText, Select, MenuItem } from '@flyksoft/design/components';

export const AddToDo = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const navigate = useNavigate();
  const [listName, setListName] = useState('');
  const [date, setDate] = useState('');
  const [status, setStatus] = useState('');
  return (
    <Grid
      container
      sx={{
        border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
        borderRadius: (theme: any) => theme.spacing(4.5),
        boxShadow: (theme: any) => theme.shadows[11],
        backgroundColor: (theme: any) => theme.palette.grey[100],
        overflow: 'hidden',
        mr: { lg: 3, xs: 2 },
        ml: { lg: 3, xs: 2 },
        width: 'auto',
        justifyContent: {
          xs: 'center',
          lg: 'start',
        },
      }}
    >
      {matches && (
        <Grid item xl={2.5} lg={3} md={3}>
          <BusinessSetupSideBar />
        </Grid>
      )}
      <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2}>
        <Grid
          container
          p={2}
          lg={8}
          mt={4}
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
        >
          <Grid item>
            <Body2 fontSize={20} fontWeight={500}>
              New List
            </Body2>
          </Grid>
          <Grid item mt={4}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              List Name
            </Body2>
            <InputText
              value={listName}
              onChange={(e) => setListName(e.target.value)}
              size='small'
              placeholder='Cleaning the massage room'
            />
          </Grid>
          <Grid item mt={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Date
            </Body2>
            <InputText
              value={date}
              onChange={(e) => setDate(e.target.value)}
              size='small'
              placeholder='2/16/2024'
            />
          </Grid>
          <Grid item mt={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Status
            </Body2>
            <Select
              onChange={(value) => {
                setStatus(value);
              }}
              defaultValue='Done'
              fullWidth
            >
              {[
                { value: 'Done1', lable: 'Done1' },
                { value: 'Done2', lable: 'Done2' },
                { value: 'Done3', lable: 'Done3' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid item>
            <Body2
              sx={{
                fontWeight: 500,
              }}
              my={2}
            >
              Description
            </Body2>
            <InputText
              placeholder='Enter your description.'
              multiline
              rows={3}
            />
          </Grid>
          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
            <Button variant='outlined'>Cancel</Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
            >
              Save
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Grid>
  );
};
