import { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';

import {
  Body2,
  InputText,
  Select,
  MenuItem,
  Button,
  Box,
} from '@flyksoft/design/components';
import { FormControlLabel, Switch } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { useNavigate, useLocation } from 'react-router-dom';
import { ROUTES } from '@flyksoft/routes/router';

export const AddService = (props: any) => {
  const [proccesingTime, setProccesingTime] = useState<boolean>(false);
  const [bufferTime, setBufferingTime] = useState<boolean>(false);
  const [createNewCategory, setCreateNewCategory] = useState<boolean>(false);
  const [category, setCategory] = useState<string>('');
  const [duration, setDuration] = useState<string>('');
  const [vat, setVat] = useState<string>('');
  const [branch, setBranch] = useState<string>('');
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const isInEditMode = location.pathname.includes('/edit'); // Update the condition based on your route structure

  console.log('location: ', location);
  function handleProccesChange() {
    setProccesingTime(!proccesingTime);
  }

  function handleBufferingTime() {
    setBufferingTime(!bufferTime);
  }
  const containerStyles = {
    m: isInEditMode ? 0 : { sm: 2, md: 2, lg: 5 },
    mr: isInEditMode ? 0 : { sm: 0, md: 0, lg: 15 },
    ml: isInEditMode ? 0 : { xl: 5, lg: 0 },
    p: 2,
    lg: isInEditMode ?  8 : null,
    sx: {
      borderRadius: (theme: any) => theme.spacing(2.5),
      border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
      backgroundColor: (theme: any) => theme.palette.background.paper,
      width: isInEditMode ? 'auto' : '600px',
      [theme.breakpoints.down('sm')]: {
        width: isInEditMode ? 'auto' : '600px', // Adjust as needed for screens under 800px
      },
    },
    direction: 'column',
  };
  return (
    <>
      <Grid {...containerStyles} direction='column'>
        <Grid item mb={3}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
              fontSize: '20px',
            }}
            mb={2}
          >
            New Service
          </Body2>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Service ID
            </Body2>
            <InputText size='small' placeholder='Enter your service id' />
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Service Name
            </Body2>
            <InputText size='small' placeholder='e.g. Long Cut' />
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Description
            </Body2>
            <InputText size='small' placeholder='Enter your description' />
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Category Name
            </Body2>
            <Select
              onChange={(value) => {
                setCategory(value);
              }}
              defaultValue='select category'
              fullWidth
            >
              {[
                { value: 'first', lable: 'category one' },
                { value: 'second', lable: 'category two' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
            <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
              <AddSquare
                style={{ cursor: 'pointer' }}
                onClick={() => navigate(ROUTES.CATEGORY_ADD.main.href)}
              />{' '}
              <Body2
                alignItems='center'
                justifyContent='center'
                display='flex'
                sx={{
                  ml: 1,
                  color: (theme: any) => theme.palette.primary.main,
                  cursor: 'pointer',
                }}
                onClick={() => navigate(ROUTES.CATEGORY_ADD.main.href)}
              >
                Add Category
              </Body2>
            </Box>
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Duration
            </Body2>
            <Select
              onChange={(value) => {
                setDuration(value);
              }}
              defaultValue='15 min'
              fullWidth
            >
              {[
                { value: 15, lable: '15 min' },
                { value: 30, lable: '30 min' },
                { value: 45, lable: '45 min' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Price
            </Body2>
            <InputText size='small' placeholder='AED 35.00' />
          </Grid>
          <Grid item mb={2}>
            <FormControlLabel
              control={
                <Switch
                  checked={proccesingTime}
                  onChange={handleProccesChange}
                  name='processing'
                />
              }
              label='Has processing time'
            />
          </Grid>
          <Grid item mb={2}>
            <FormControlLabel
              control={
                <Switch
                  checked={bufferTime}
                  onChange={handleBufferingTime}
                  name='buffer time'
                />
              }
              label='Has buffer time'
            />
          </Grid>
          <Grid item mb={2}>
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
                setVat(value);
              }}
              defaultValue='5%'
              fullWidth
            >
              {[
                { value: 15, lable: '15%' },
                { value: 30, lable: '30%' },
                { value: 45, lable: '45%' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              loyalty points
            </Body2>
            <InputText size='small' placeholder='e.g. 10' />
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Branch
            </Body2>
            <Select
              onChange={(value) => {
                setBranch(value);
              }}
              defaultValue='beautiful minds salon'
              fullWidth
            >
              {[
                { value: 1, lable: 'beautiful minds salon1' },
                { value: 2, lable: 'beautiful minds salon2' },
                { value: 3, lable: 'beautiful minds salon3' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
            <Button variant='outlined'>Cancel</Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
            >
              Create
            </Button>
          </Box>
        </Grid>
      </Grid>
    </>
  );
};
