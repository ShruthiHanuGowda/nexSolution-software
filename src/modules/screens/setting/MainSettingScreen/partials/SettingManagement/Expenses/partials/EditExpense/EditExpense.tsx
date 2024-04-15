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

export const EditExpense = () => {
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
              Edit Expenses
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
              Date
            </Body2>
            <InputText
              value={listName}
              onChange={(e) => setListName(e.target.value)}
              size='small'
              placeholder='Select the date'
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
              Name
            </Body2>
            <InputText
              value={date}
              onChange={(e) => setDate(e.target.value)}
              size='small'
              placeholder='Enter the name'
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
              Expenses type
            </Body2>
            <InputText
              value={date}
              onChange={(e) => setDate(e.target.value)}
              size='small'
              placeholder='e.g. Stationary expenses'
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
              defaultValue='Employee'
              fullWidth
            >
              {[
                { value: 'Select employee1', lable: 'Select employee1' },
                { value: 'Select employee2', lable: 'Select employee2' },
                { value: 'Select employee3', lable: 'Select employee3' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid item mt={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Payment method
            </Body2>
            <Select
              onChange={(value) => {
                setStatus(value);
              }}
              defaultValue='Employee'
              fullWidth
            >
              {[
                { value: 'Select method1', lable: 'Select method1' },
                { value: 'Select method2', lable: 'Select method2' },
                { value: 'Select method3', lable: 'Select method3' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid item mt={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Vat
            </Body2>
            <Select
              onChange={(value) => {
                setStatus(value);
              }}
              defaultValue='Employee'
              fullWidth
            >
              {[
                { value: '5%', lable: '5%' },
                { value: '10%', lable: '10%' },
                { value: '15%', lable: '15%' },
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
              mt={2}
            >
              Amount
            </Body2>
            <InputText
              placeholder='Cash payment out of the cash drawer.'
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
