import { useState } from 'react';
import {
  Avatar,
  FormControl,
  FormControlLabel,
  MenuItem,
  Select,
  styled,
  Switch,
  TextField,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';
import { useGetFilteredCustomer } from 'apis/Customer/customerApi';
import { useCreateWaitlist, useGetWaitlists } from 'apis/Waitlist/waitlistApi';
import dayjs from 'dayjs';
import { atom, useAtom, useSetAtom } from 'jotai';

import {
  Autocomplete,
  Body2,
  Box,
  Button,
  Divider,
  H5,
  InputText,
} from '@flyksoft/design/components';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import {
  AddSquare,
  ArrowRight,
  MessageSvg,
  TrashSvg,
} from '@flyksoft/icons/svg';
import { CallSvg } from '@flyksoft/icons/svg/common/CallSvg';
import { TimeSvg } from '@flyksoft/icons/svg/common/TimeSvg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { customerQuerySearch } from '@flyksoft/modules/screens/customer/MainCustomerScreen/partials/TableSearchAndFilter/partials';

import AddServiceMenu from './WaitListDrawer/AddServiceMenu';

type WaitListDrawerProps = {
  onClose: () => void;
  timeInfo: any;
};
export const waitlistFilterAtom = atom({
  customer: '',
  note: '',
  soonAsPossible: false,
  services: [
    {
      service: '',
      employee: '',
      duration: 0,
      price: 0,
    },
  ],
  requestDates: [
    {
      date: '',
      times: [],
    },
  ],
});
export const WaitListDrawer = (props: WaitListDrawerProps) => {
  const [showFilters, setShowFilters] = useState(false);
  const [customer, setCustomer] = useState();
  const [note, setNote] = useState('');
  const [waitlistFilter, setWaitlistFilter] = useAtom(waitlistFilterAtom);
  const setAlert = useSetAtom(alertAtom);

  const [requestedDate, setRequestedDate] = useState();
  const [times, setTimes] = useState();
  console.log('waitlistFilter', waitlistFilter);
  const [customerFilter, setCustomerFilter] = useAtom(customerQuerySearch);

  const { data: customers } = useGetFilteredCustomer(BRANCH_ID);
  const { data: waitlists } = useGetWaitlists();

  const createWaitlist = useCreateWaitlist();

  const customersList =
    customers?.results?.map((customer) => ({
      label: customer.name,
      id: customer.id,
      phone: customer.phone,
      email: customer.email,
    })) || [];

  const handleBook = () => {
    createWaitlist.mutate(waitlistFilter, {
      onSuccess: () => {
        setShowFilters(false);
        setAlert({
          open: true,
          message: 'Waitlist successfully added',
          severity: 'success',
        });
      },
      onError: () => {
        setAlert({
          open: true,
          message: error.message,
          severity: 'error',
        });
      },
    });
  };
  return (
    <Box
      sx={{
        borderLeft: (theme) => `1px solid ${theme.palette.grey[400]}`,
        borderBottom: (theme) => `1px solid ${theme.palette.grey[400]}`,
        boxShadow: (theme) => theme.shadows[9],
        backgroundColor: (theme) => theme.palette.background.paper,
        height: 650,
        overflow: 'auto',
        position: 'absolute',
        top: 110,
        right: 22,
        zIndex: 100,
        width: 390,
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '0 25px 25px 0',
      }}
    >
      <Box sx={{ flex: 1 }}>
        <H5 sx={{ p: 3 }}>Wait list</H5>
        <Divider />
        {!showFilters && (
          <Box
            display='flex'
            sx={{ mt: 1, pl: 3, pt: 1 }}
            flexDirection='row'
            onClick={() => setShowFilters(true)}
          >
            <AddSquare style={{ cursor: 'pointer', width: '14px' }} />{' '}
            <Body2
              alignItems='center'
              justifyContent='center'
              display='flex'
              sx={{
                ml: 1,
                color: (theme: any) => theme.palette.primary.main,
                cursor: 'pointer',
              }}
            >
              Add Service
            </Body2>
          </Box>
        )}
        {!showFilters && (
          <Box sx={{ p: 3, gap: 1, display: 'flex', flexDirection: 'column' }}>
            {waitlists?.results?.map((waitlist) => {
              const date = new Date(waitlist?.createdAt);
              const formattedDate = date.toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'short',
                day: 'numeric',
              });
              return (
                <Box
                  sx={{
                    display: 'flex',
                    border: '1px #C0C0C0 solid',
                    borderRadius: '10px',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    p: 3,
                  }}
                >
                  <Box>
                    <Body2 sx={{ fontSize: '14px', fontWeight: 600, mb: 1 }}>
                      {waitlist?.employees[0]?.name}
                    </Body2>
                    <Body2 sx={{ fontSize: '13px', fontWeight: 500, mb: 1 }}>
                      {formattedDate}
                    </Body2>
                    <Body2 sx={{ fontSize: '13px', fontWeight: 500 }}>
                      1 service with {waitlist?.employees[0]?.name}
                    </Body2>
                  </Box>
                  <ArrowRight />
                </Box>
              );
            })}
          </Box>
        )}
        {showFilters && (
          <>
            <Box sx={{ pt: 1 }}>
              {!customer?.label ? (
                <Autocomplete
                  disablePortal
                  value={
                    customersList.find((item) => item.id === customer)?.label
                  }
                  id='combo-box-demo'
                  options={customersList}
                  sx={{
                    mt: 2,
                    px: { lg: 3, xs: 4 },
                    alignContent: 'center',
                    '& .MuiInputBase-input': {
                      fontWeight: '600 !important',
                    },
                    '& .MuiTypography-root': {
                      fontSize: '14px',
                      fontWeight: 600,
                    },
                  }}
                  onChange={(event, newValue) => {
                    if (newValue) {
                      setCustomer(newValue);
                      // setAppointmentInfo({
                      //   ...appointmentInfo,
                      //   customer: newValue,
                      // });
                      setWaitlistFilter({
                        ...waitlistFilter,
                        customer: newValue.id,
                      });
                    }
                  }}
                  renderInput={(params) => (
                    <InputText
                      {...params}
                      onChange={(e) => {
                        setCustomerFilter({
                          ...customerFilter,
                          query: e.target.value,
                        });
                      }}
                      placeholder='Search customer...'
                      sx={{
                        '& .MuiAutocomplete-endAdornment': {
                          display: 'none',
                        },
                      }}
                    />
                  )}
                />
              ) : (
                <>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 3,
                      p: 3,
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        width: '100%',
                      }}
                    >
                      <Avatar
                        sx={{
                          width: 66,
                          height: 66,
                          mr: 2,
                        }}
                        alt='customer'
                      />
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          width: '100%',
                        }}
                      >
                        <Box
                          sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 1,
                          }}
                        >
                          <Body2 sx={{ fontSize: '16px', fontWeight: '600' }}>
                            {customer?.label}
                          </Body2>
                          {/* <Body2
                        sx={{
                          fontSize: '12px',
                          fontWeight: '500',
                          color: '#808080',
                        }}
                      >
                        New Customer
                      </Body2> */}
                        </Box>
                        <TrashSvg
                          fill='#808080'
                          onClick={
                            () => {
                              setCustomer(null);
                              setWaitlistFilter({
                                ...waitlistFilter,
                                customer: '',
                              });
                            }
                            // setAppointmentInfo({
                            //   ...appointmentInfo,
                            //   customer: {
                            //     label: '',
                            //     id: '',
                            //   },
                            // })
                          }
                        />
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                      <MessageSvg />
                      <Body2
                        sx={{
                          fontSize: '14px',
                          fontWeight: '500',
                        }}
                      >
                        {customer?.email}
                      </Body2>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                      <CallSvg />
                      <Body2
                        sx={{
                          fontSize: '14px',
                          fontWeight: '500',
                        }}
                      >
                        {customer?.phone}
                      </Body2>
                    </Box>
                  </Box>
                  <Divider />
                </>
              )}
            </Box>

            <AddServiceMenu />
            <Divider sx={{ pt: 3 }} />

            <Box
              sx={{
                p: 3,
              }}
            >
              <Body2
                sx={{
                  fontSize: '14px',
                  fontWeight: '500',
                  color: '#808080',
                  pb: 2,
                }}
              >
                Request date
              </Body2>
              <StyledDatePicker
                value={requestedDate}
                onChange={(date) => {
                  setRequestedDate(date);
                  setWaitlistFilter((prevFilter) => ({
                    ...prevFilter,
                    requestDates: [
                      {
                        date: dayjs(date).format('YYYY-MM-DD'),
                        times: prevFilter.requestDates[0]?.times || [],
                      },
                    ],
                  }));
                }}
                renderInput={(params) => <TextField {...params} />}
              />
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <TimeSvg sx={{ mr: 3 }} />
                <FormControl
                  variant='standard'
                  sx={{
                    m: 1,
                    minWidth: 120,
                    mb: 3,
                    '& .MuiInputBase-root': {
                      border: 'unset',
                    },
                    '& .MuiInputBase-root:hover': {
                      border: 'unset',
                    },
                    '& .MuiSelect-root:hover': {
                      border: 'unset',
                    },
                    '& .MuiInput-input:focus': {
                      backgroundColor: 'unset',
                    },
                  }}
                >
                  <Select
                    labelId='demo-simple-select-standard-label'
                    id='demo-simple-select-standard'
                    value={times}
                    onChange={(e) => {
                      setTimes(e.target.value);
                      setWaitlistFilter((prevFilter) => ({
                        ...prevFilter,
                        requestDates: [
                          {
                            date: prevFilter.requestDates[0]?.date || '',
                            times: [e.target.value],
                          },
                        ],
                      }));
                    }}
                  >
                    <MenuItem value=''>{/* <em>None</em> */}</MenuItem>
                    <MenuItem value='morning'>morning</MenuItem>
                    <MenuItem value='afternoon'>afternoon</MenuItem>
                    <MenuItem value='evening'>evening</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <FormControlLabel
                sx={{
                  alignContent: 'center',
                  '&.MuiFormControlLabel-root': {
                    color: '#5546A0',
                  },
                  '& .MuiTypography-root': {
                    fontSize: '14px',
                    fontWeight: 600,
                  },
                }}
                control={
                  <Switch
                    size='medium'
                    checked={waitlistFilter.soonAsPossible}
                    onChange={() =>
                      setWaitlistFilter((prevFilter) => ({
                        ...prevFilter,
                        soonAsPossible: !prevFilter.soonAsPossible,
                      }))
                    }
                  />
                }
                label='as soon as possible'
              />
            </Box>
            <Divider />

            <InputText
              sx={{
                pt: 2,
                mt: 2,
                px: { lg: 3, xs: 4 },
              }}
              size='small'
              variant='outlined'
              value={note}
              placeholder='Add an appointment note'
              onChange={(e) => {
                setNote(e.target.value);
                setWaitlistFilter((prevFilter) => ({
                  ...prevFilter,
                  note: e.target.value,
                }));
              }}
            />
          </>
        )}
      </Box>

      {showFilters && (
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, py: 4 }}>
          <Button onClick={() => props.onClose()} variant='outlined'>
            Cancel
          </Button>
          <Button
            sx={{ borderRadius: '10px !important', px: 4 }}
            variant='contained'
            onClick={handleBook}
          >
            Book
          </Button>
        </Box>
      )}
    </Box>
  );
};

const StyledDatePicker = styled(DatePicker)({
  marginBottom: '8px',
  '& .MuiInputBase-root input': {
    padding: '11px 14px',
  },
});
