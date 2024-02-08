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
import { useCreateServiceMutation } from 'apis/Service/serviceApi';
import { useGetServicesQuery } from 'apis/Service/serviceApi';
import { useEffect } from 'react';

export const AddService = (props: any) => {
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
  const result = useGetServicesQuery();
  useEffect(() => {
    let cNames = [];
    cNames = result?.data?.results?.map((el) => ({
      lable: el.name,
      value: el.id,
    }));
    setCategoriesNames(cNames);
  }, [result?.data?.results]);
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const isInEditMode = location.pathname.includes('/edit'); // Update the condition based on your route structure
  const [createService] = useCreateServiceMutation();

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

  const createServiceHandler = () => {
    createService({
      name: serviceName,
      description: description,
      categoryId: categoryId,
      duration: duration,
      price: price,
      vatId : vat
    });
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
            <InputText
              value={serviceID}
              onChange={(e) => setServiceID(e.target.value)}
              size='small'
              placeholder='Enter your service id'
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
              Service Name
            </Body2>
            <InputText
              value={serviceName}
              onChange={(e) => setServiceName(e.target.value)}
              size='small'
              placeholder='e.g. Long Cut'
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
              Description
            </Body2>
            <InputText
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              size='small'
              placeholder='Enter your description'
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
              Category Name
            </Body2>
            <Select
              onChange={(value) => {
                setCategoryId(value);
              }}
              defaultValue='select category'
              fullWidth
            >
              {categoriesNames?.map((i) => (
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
              defaultValue='0'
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
            <InputText
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              size='small'
              placeholder='AED 35.00'
            />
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
          {proccesingTime ? (
            <>
              <Grid item mb={2}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  Processing time
                </Body2>
                <Select
                  onChange={(value) => {
                    setProcessingTimeVal(value);
                  }}
                  defaultValue='0'
                  fullWidth
                  value={proccessingTimeVal}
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
                {' '}
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  Finish time
                </Body2>
                <Select
                  onChange={(value) => {
                    setFinishTime(value);
                  }}
                  defaultValue='0'
                  fullWidth
                  value={finishTime}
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
            </>
          ) : null}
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
          {bufferTime ? (
            <>
              <Grid item mb={2}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  Before buffer time
                </Body2>
                <Select
                  onChange={(value) => {
                    setBeforeTime(value);
                  }}
                  defaultValue='0'
                  fullWidth
                  value={beforeBufferTime}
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
                {' '}
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  After buffer time
                </Body2>
                <Select
                  onChange={(value) => {
                    setAfterBufferTime(value);
                  }}
                  defaultValue='0'
                  fullWidth
                  value={afterBufferTime}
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
            </>
          ) : null}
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
