import { Input, Typography, useTheme } from '@mui/material';
import { useEnableAllServiceEmployees } from 'apis/Employee/EmployeeApis';
import {
  useGetServiceEmployees,
  useUpdateEmployeesService,
} from 'apis/Service/serviceApis';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  Box,
  FormControlLabel,
  Grid,
  Switch,
} from '@flyksoft/design/components/importer';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { Skeleton } from '@mui/material';

export const ServiceEmployee = () => {
  const { id } = useParams();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isLoading ,data: servicesEmployee } = useGetServiceEmployees(id!);
  const theme = useTheme();
  const updateEmployeeServiceMutation = useUpdateEmployeesService();

  const [state , setState] = useState<any[]>([]);

  const enableAllService = useEnableAllServiceEmployees(id!);


  useEffect(()=>{
    setState(servicesEmployee?.results as any[])
  }, [servicesEmployee]);

  const toggleActiveService = (employeeId: string, newOption: any) => {
    const newService = {
      items: [
        {

          ...newOption,
          service: id,
        },
      ],
    };
    
    let newState = state.map(s=>{
      if(s?.employee?.id == employeeId){
        s.isActive = newOption.isActive;
      }
      return s
    });

    setState(newState);

    updateEmployeeServiceMutation({
      employeeId: employeeId,
      updatedService: newService,
    });
  };

  const [visibleAdditionalOptions, setVisibleAdditionalOptions] = useState<any[]>([]);
  const toggleAdditionalOptionsVisibility = (employeeId) => {
    setVisibleAdditionalOptions((prevState:any[]) => {
      if (prevState.includes(employeeId)) {
        // If the ID is already in the array, remove it
        return prevState.filter((id) => id !== employeeId);
      } else {
        // If the ID is not in the array, add it
        return [...prevState, employeeId];
      }
    });
  };
  const handleDurationChange = (e, employee) => {
    const newDuration = Number(e.target.value);


    const newService = {
      items: [
        {
          ...employee,
          service: id,
          duration: newDuration,
        },
      ],
    };

    let newState = state.map(s=>{
      if(s?.employee?.id == employee?.employee?.id){
        s.duration = newDuration;
      }
      return s
    });

    setState(newState);

    updateEmployeeServiceMutation({
      employeeId: employee.employee.id,
      updatedService: newService,
    });
  };
  const handlePriceChange = (e, employee) => {
    const newPrice = Number(e.target.value);

    const newService = {
      items: [
        {
          ...employee,
          service: id,
          price: newPrice,
        },
      ],
    };

    let newState = state.map(s=>{
      if(s?.employee?.id == employee?.employee?.id){
        s.price = newPrice;
      }
      return s
    });

    setState(newState);

    updateEmployeeServiceMutation({
      employeeId: employee.employee.id,
      updatedService: newService,
    });
  };
  return (
    <Grid
      container
      p={2}
      lg={8}
      sx={{
        width: '600px', // Default width for larger screens
        [theme.breakpoints.down('sm')]: {
          width: 'auto', // Set width to auto for screens under 800px
        },
      }}
      direction='column'
      spacing={2}
    >
      <Box>
        <Typography
          fontWeight={600}
          sx={{
            display: 'flex',
            justifyContent: 'end',
            mb: 2,
            color: (theme) => theme.palette.primary.main,
            cursor: 'pointer',
          }}
          fontSize={{ lg: 16, xs: 14 }}
          onClick={() => enableAllService.mutate()}
        >
          {t('Select all')}
        </Typography>
      </Box>

      {
        isLoading && (
          <>
          <Skeleton variant="rectangular" width={"100%"} height={60} sx={{mt: 1}}/>
          <Skeleton variant="rectangular" width={"100%"} height={60} sx={{mt: 1}}/>
          <Skeleton variant="rectangular" width={"100%"} height={60} sx={{mt: 1}}/>
          </>
        )
      }
      {
      !isLoading &&
      state?.map((employee) => (
        <Grid
          container
          direction='column'
          p={2}
          sx={{
            backgroundColor: (theme: any) => theme.palette.background.paper,
            border: (theme) => `2px solid ${theme.palette.grey[300]}`,
            borderRadius: (theme: any) => theme.spacing(2.5),
          }}
          mb={2}
          key={employee?.employee?.id}
        >
          <Grid item mb={4}>
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '16px',
                  fontWeight: 600,
                },
              }}
              control={
                <Switch
                  checked={employee.isActive}
                  onChange={(e) =>
                    toggleActiveService(employee.employee.id, {
                      ...employee,
                      isActive: e?.target?.checked ?? false,
                    })
                  }
                  name='employeeStatus'
                />
              }
              label={employee?.employee?.name}
            />
          </Grid>
          <Grid container justifyContent='space-between' direction='row' mb={4}>
            <Grid item ml={6}>
              <Body2 fontSize={16} fontWeight={500}>
                {t('Duration')}
              </Body2>
            </Grid>
            <Grid item>
              {/* <InputText label='45min' value="45min" variant='standard' placeholder="hello" /> */}
              {/* <Body2
                pl={4}
                fontSize={16}
                fontWeight={500}
                sx={{
                  borderBottom: (theme) =>
                    `2px solid ${theme.palette.grey[300]}`,
                }}
              >
                {employee.duration}
              </Body2> */}
              <Input
                type='number'
                inputProps={{
                  min: 0,
                }}
                value={ employee.duration}
                onChange={(e) => handleDurationChange(e, employee)}
                sx={{
                  '& .MuiInputBase-root': { border: 'none' },
                  paddingLeft: '16px',
                  fontSize: '16px',
                  width: '80px',
                  fontWeight: 500,
                  // borderBottom: `2px solid ${theme.palette.grey[300]}`,
                }}
              />
            </Grid>
          </Grid>
          <Grid container justifyContent='space-between' mb={4}>
            <Grid item ml={6}>
              <Body2 fontSize={16} fontWeight={500}>
                {t('Price')}
              </Body2>
            </Grid>
            <Grid item>
              {/* <Body2
                pl={4}
                fontWeight={500}
                fontSize={16}
                sx={{
                  borderBottom: (theme) =>
                    `2px solid ${theme.palette.grey[300]}`,
                }}
              >
                AED {employee.price}
              </Body2> */}
              <Input
                type='number'
                value={ employee.price}
                onChange={(e) => handlePriceChange(e, employee)}
                sx={{
                  '& .MuiInputBase-root': { border: 'none' },
                  paddingLeft: '16px',
                  fontSize: '16px',
                  width: '80px',
                  fontWeight: 500,
                  // borderBottom: `2px solid ${theme.palette.grey[300]}`,
                }}
              />
            </Grid>
          </Grid>
          {!visibleAdditionalOptions?.includes(employee.employee.id) ? (
            <Grid item ml={6}>
              <Body2
                fontWeight={500}
                sx={{
                  color: (theme) => theme.palette.primary.main,
                  cursor: 'pointer',
                }}
                fontSize={16}
                onClick={() => {
                  toggleAdditionalOptionsVisibility(employee.employee.id);
                }}
              >
                {t('Additional Option')}
              </Body2>
            </Grid>
          ) : null}
          {visibleAdditionalOptions?.includes(employee.employee.id) ? (
            <Grid id='additional' container direction='row'>
              <Grid
                item
                lg={12}
                sx={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}
                mt={2}
                ml={6}
              >
                <Body2 fontSize={15} fontWeight={500}>
                  {t('Enable in online booking')}
                </Body2>
                <FormControlLabel
                  label=" "
                  sx={{
                    '& .MuiTypography-root': {
                      fontSize: '16px',
                      fontWeight: 600,
                    },
                  }}
                  control={
                    <Switch
                      checked={employee.enableOnlineBooking}
                      onChange={(e) =>
                        toggleActiveService(employee.employee.id, {
                          ...employee,
                          enableOnlineBooking: e.target.checked,
                        })
                      }
                      name='enableOnlineBooking'
                    />
                  }
                />
              </Grid>
              <Grid
                item
                lg={12}
                sx={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}
                mt={3}
                ml={6}
              >
                <Body2 fontSize={15} fontWeight={500}>
                  {t('Online booking')}
                </Body2>
                <Body2
                  fontWeight={600}
                  fontSize={14}
                  sx={{ color: '#5546A0', cursor: 'pointer' }}
                >
                  {t('Direct link')}
                </Body2>
              </Grid>
            </Grid>
          ) : null}
        </Grid>
      ))}
      <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
        <AddSquare
          style={{ cursor: 'pointer' }}
          onClick={() => console.log('ads')}
        />{' '}
        <Body2
          alignItems='center'
          justifyContent='center'
          display='flex'
          fontSize={15}
          fontWeight={500}
          sx={{
            ml: 1,
            color: (theme: any) => theme.palette.primary.main,
            cursor: 'pointer',
          }}
          onClick={() => navigate('/en/employees/add')}
        >
          {t('Add New Employee')}
        </Body2>
      </Box>
    </Grid>
  );
};
