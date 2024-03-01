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
import { useNavigate, useLocation } from 'react-router-dom';
import { ROUTES } from '@flyksoft/routes/router';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';

export const AddBranchAddPart = (props: any) => {
  const [serviceID, setServiceID] = useState('');
  const [serviceName, setServiceName] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState<number>(0);
  const [proccesingTime, setProccesingTime] = useState<boolean>(false);
  const [proccessingTimeVal, setProcessingTimeVal] = useState<number>(0);
  const [finishTime, setFinishTime] = useState<number>(0);
  const [bufferTime, setBufferingTime] = useState<boolean>(false);
  const [beforeBufferTime, setBeforeTime] = useState<number>(0);
  const [afterBufferTime, setAfterBufferTime] = useState<number>(0);
  const [categoryId, setCategoryId] = useState<string>('');
  const [price, setPrice] = useState<boolean>(0);
  const [vat, setVat] = useState<string>('');
  const [branch, setBranch] = useState<string>('');
  const [categoriesNames, setCategoriesNames] = useState<Array<string>>([]);

  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const isInEditMode = location.pathname.includes('/edit');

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
    lg: isInEditMode ? 8 : null,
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
            New Branch
          </Body2>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Branch Name
            </Body2>
            <InputText
              value={serviceID}
              onChange={(e) => setServiceID(e.target.value)}
              size='small'
              placeholder='Beautiful Minds Salon'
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
              Address
            </Body2>
            <InputText
              value={serviceName}
              onChange={(e) => setServiceName(e.target.value)}
              size='small'
              placeholder='address'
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
              City
            </Body2>
            <InputText
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              size='small'
              placeholder='city'
            />
          </Grid>
          <Grid item mb={2}>
            <Grid container sx={{ justifyContent: 'space-between' }}>
              <Grid item lg={5}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  State
                </Body2>
                <InputText
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  size='small'
                  placeholder='State'
                />
              </Grid>
              <Grid item lg={5}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  Zip Code
                </Body2>
                <InputText
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  size='small'
                  placeholder='Zip Code'
                />
              </Grid>
            </Grid>
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Branch Type
            </Body2>
            <Select
              onChange={(value) => {
                setDuration(value);
              }}
              defaultValue='Spa'
              fullWidth
            >
              {[
                { value: 15, lable: 'Spa' },
                { value: 30, lable: 'Spa2' },
                { value: 45, lable: 'Spa3' },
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
              Gender
            </Body2>
            <Select
              onChange={(value) => {
                setDuration(value);
              }}
              defaultValue='Female'
              fullWidth
            >
              {[
                { value: 15, lable: 'Female' },
                { value: 30, lable: 'Male' },
                { value: 45, lable: 'BiSexual' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid item>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Description
            </Body2>
            <InputText
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              size='small'
              placeholder='Enter description'
            />
          </Grid>
          <Grid item mt={3} mb={3}>
            <Body2 fontSize={16} fontWeight={600}>
              Contact Details
            </Body2>
          </Grid>
          <Grid item mb={3}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Email
            </Body2>
            <InputText
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              size='small'
              placeholder='mohammadib2024@gmail.com'
            />
          </Grid>
          <Grid item mb={3}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Phone Number
            </Body2>
            <InputText
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              size='small'
              placeholder='+971546879201'
            />
          </Grid>
          <Grid item>
            <Body2 fontSize={16} fontWeight={600}>
              Taxes
            </Body2>
            <Body2>
              Tax rates will be automatically applied at checkout. You can turn
              them off for specific services and products if needed.
            </Body2>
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
              defaultValue='5'
              fullWidth
            >
              {[
                { value: '15', lable: '15%' },
                { value: '30', lable: '30%' },
                { value: '45', lable: '45%' },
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
