import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { Typography } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import {
  useEnableAllEmployeesService,
  useGetEmployeeServices,
} from 'apis/Employee/EmployeeApis';
import { useUpdateEmployeesService } from 'apis/Service/serviceApis';

import {
  Body1,
  Body2,
  Box,
  FormControlLabel,
  Grid,
  Input,
  Switch,
} from '@flyksoft/design';
import { Skeleton } from '@mui/material';

export const EmployeeServices = () => {
  const matches = useMediaQuery('(max-width:450px)');
  const { id } = useParams();
  const { data: employeeServices, isLoading } = useGetEmployeeServices(id!);
  const updateEmployeeServiceMutation = useUpdateEmployeesService();
  const { t } = useTranslation();
  const [visibleAdditionalOptions, setVisibleAdditionalOptions] = useState([]);
  const [durations, setDurations] = useState({});
  const [prices, setPrices] = useState({});
  const enableAllService = useEnableAllEmployeesService(id!);
  const toggleAdditionalOptionsVisibility = (serviceId: string) => {
    setVisibleAdditionalOptions((prevState: any) => {
      if (prevState.includes(serviceId as never)) {
        // If the ID is already in the array, remove it
        return prevState.filter((id: string) => id !== serviceId);
      } else {
        // If the ID is not in the array, add it
        return [...prevState, serviceId];
      }
    });
  };

  const [state , setState] = useState<any[]>([]);
  useEffect(()=>{
    setState(employeeServices?.results as any[])
  }, [employeeServices]);


  const toggleActive = (employeeId: string, newOption: any) => {
    const newService = {
      items: [
        {

          ...newOption,
          service: newOption.service.id,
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

  const handleDurationChange = (e, item) => {
    const newDuration = Number(e.target.value);

    setDurations((prevDurations) => ({
      ...prevDurations,
      [item?.service?.id]: newDuration,
    }));

    const newService = {
      items: [
        {
          ...item,
          service: item?.service?.id,
          duration: newDuration,
        },
      ],
    };

    let newState = state.map(s=>{
      if(s?.employee?.id == item?.employee?.id){
        s.duration = newDuration;
      }
      return s
    });

    setState(newState);

    updateEmployeeServiceMutation({
      employeeId: id!,
      updatedService: newService,
    });
  };
  const handlePriceChange = (e, item) => {
    const newPrice = Number(e.target.value);

    setPrices((prevPrices) => ({
      ...prevPrices,
      [item?.service?.id]: newPrice,
    }));

    const newService = {
      items: [
        {
          ...item,
          service: item?.service?.id,
          price: newPrice,
        },
      ],
    };

    let newState = state.map(s=>{
      if(s?.employee?.id == item?.employee?.id){
        s.price = newPrice;
      }
      return s
    });

    setState(newState);

    updateEmployeeServiceMutation({
      employeeId: id!,
      updatedService: newService,
    });

  };

  return (
    <>
      {isLoading &&
        <Box>
          <Skeleton variant="rounded" sx={{ mt: 2 }} width={'96%'} height={220} />
          <Skeleton variant="rounded" sx={{ mt: 2 }} width={'96%'} height={220} />
          <Skeleton variant="rounded" sx={{ mt: 2 }} width={'96%'} height={220} />
          <Skeleton variant="rounded" sx={{ mt: 2 }} width={'96%'} height={220} />

        </Box>
      }

      <Box>
        <Typography
          fontWeight={600}
          sx={{
            display: 'flex',
            justifyContent: 'end',
            mr: 3,
            color: (theme) => theme.palette.primary.main,
            cursor: 'pointer',
          }}
          fontSize={{ lg: 16, xs: 14 }}
          onClick={() => enableAllService.mutate()}
        >
          {t('Select All')}
        </Typography>
      </Box>
      {state?.map((cat) => (
        <>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              mb: 2,
              ml: 2,
              mt: 2,
            }}
          >
            <Body1 sx={{ fontWeight: 600 }}>{cat?.categoryName}</Body1>
            {/* <ButtonBase>
              <Body1
                sx={{
                  color: (theme) => theme.palette.primary.main,
                  fontWeight: 600,
                }}
              >
                Enable All
              </Body1>
            </ButtonBase> */}
          </Box>
          {cat?.services?.map((item) => (
            <Grid
              container
              direction='column'
              p={2}
              sx={{
                backgroundColor: (theme: any) => theme.palette.background.paper,
                border: (theme) => `2px solid ${theme.palette.grey[300]}`,
                borderRadius: (theme: any) => theme.spacing(1.5),
                width: 'auto',
              }}
              mb={2}
              mx={2}
              key={item?.service?.id}
            >
              <Grid item mb={4}>
                <FormControlLabel
                  sx={{
                    '& .MuiTypography-root': {
                      fontSize: matches ? '14px' : '16px',
                      fontWeight: 600,
                    },
                  }}
                  control={
                    <Switch
                      value={item?.isActive }
                      checked={item?.isActive}
                      onChange={(e) => {
                        toggleActive(id!, {
                          ...item,
                          isActive: e?.target?.checked ?? false,
                        });
                      }}
                      name='employeeStatus'
                    />
                  }
                  label={item?.service?.name}
                />
              </Grid>
              <Grid
                container
                justifyContent='space-between'
                direction='row'
                mb={4}
              >
                <Grid
                  item
                  ml={6}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Body2 fontSize={{ lg: 16, xs: 12 }} fontWeight={500}>
                    {t('Duration')}
                  </Body2>
                </Grid>
                <Grid item>
                  <Input
                    type='number'
                    inputProps={{
                      min: 0,
                    }}
                    value={item?.duration}
                    onChange={(e) => handleDurationChange(e, item)}
                    sx={{
                      '&.MuiInputBase-root': { border: 'none' },
                      paddingLeft: '16px',
                      fontSize: '16px',
                      width: '80px',
                      fontWeight: 500,
                    }}
                  />
                </Grid>
              </Grid>
              <Grid container justifyContent='space-between' mb={4}>
                <Grid
                  item
                  ml={6}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Body2 fontSize={{ lg: 16, xs: 12 }} fontWeight={500}>
                    {t('Price')}
                  </Body2>
                </Grid>
                <Grid item>
                  <Input
                    type='number'
                    inputProps={{
                      min: 0,
                    }}
                    value={prices[item?.price] || item?.price}
                    onChange={(e) => handlePriceChange(e, item)}
                    sx={{
                      '& .MuiInputBase-root': { border: 'none' },
                      paddingLeft: '16px',
                      fontSize: '16px',
                      width: '80px',
                      fontWeight: 500,
                    }}
                  />
                </Grid>
              </Grid>
              {!visibleAdditionalOptions?.includes(item?.service?.id as never) ? (
                <Grid item ml={6}>
                  <Body2
                    fontWeight={500}
                    sx={{
                      color: (theme) => theme.palette.primary.main,
                      cursor: 'pointer',
                    }}
                    fontSize={{ lg: 16, xs: 14 }}
                    onClick={() => {
                      toggleAdditionalOptionsVisibility(item?.service.id);
                    }}
                  >
                    {t('Additional Option')}
                  </Body2>
                </Grid>
              ) : null}
              {visibleAdditionalOptions?.includes(item?.service?.id as never) ? (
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
                    <Body2 fontSize={{ lg: 15, xs: 12 }} fontWeight={500}>
                      {'Enable in online booking'}
                    </Body2>
                    <FormControlLabel
                      label=''
                      sx={{
                        '& .MuiTypography-root': {
                          fontSize: matches ? '12px' : '16px',
                          fontWeight: 600,
                        },
                      }}
                      control={
                        <Switch
                          checked={item?.enableOnlineBooking}
                          onChange={() => {
                            updateEmployeeServiceMutation({
                              employeeId: id!,
                              updatedService: {
                                items: [
                                  {
                                    isActive: item?.isActive,
                                    service: item?.service?.id,
                                    duration: item?.duration,
                                    price: item?.price,
                                    enableOnlineBooking:
                                      !item?.enableOnlineBooking,
                                  },
                                ],
                              },
                            });
                          }}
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
                    <Body2 fontSize={{ lg: 15, xs: 12 }} fontWeight={500}>
                      {t('Online booking')}
                    </Body2>
                    <Body2
                      fontWeight={600}
                      fontSize={{ lg: 14, xs: 12 }}
                      sx={{
                        color: '#5546A0',
                        cursor: 'pointer',
                        marginLeft: '.3rem',
                      }}
                    >
                      {t('Direct link')}
                    </Body2>
                  </Grid>
                </Grid>
              ) : null}
            </Grid>
          ))}
        </>
      ))}

    </>
  );
};
