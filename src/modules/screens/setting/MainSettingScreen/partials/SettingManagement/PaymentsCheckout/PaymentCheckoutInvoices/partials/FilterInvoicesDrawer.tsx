import { useState } from 'react';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import {
  Autocomplete,
  Checkbox,
  Grid,
  MenuItem,
  Select,
  styled,
  TextField,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';
import { useGetEmployeesSearch } from 'apis/Service/serviceApis';
import { atom, useAtom } from 'jotai';

import { Body2, Box, H5, InputText } from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';

export const filterInvoicesDrawerAtom = atom(false);
export const filterInvoicesStatusAtom = atom();
export const filterInvoicesPaymentMethodAtom = atom();
export const filterInvoicesStartDateAtom = atom();
export const filterInvoicesEndDateAtom = atom();
export const filterInvoicesEmployeesAtom = atom([]);
export const filterInvoicesAmountAtom = atom({
  fromAmount: '',
  toAmount: '',
});
export const FilterInvoicesDrawer = () => {
  const [query, setQuery] = useState(' ');
  const [selectedEmployeeItems, setSelectedEmployeeItems] = useAtom(
    filterInvoicesEmployeesAtom
  );

  const [openFilter, setOpenFilter] = useAtom(filterInvoicesDrawerAtom);
  const [status, setStatus] = useAtom(filterInvoicesStatusAtom);
  const [startDate, setStartDate] = useAtom(filterInvoicesStartDateAtom);
  const [endDate, setEndDate] = useAtom(filterInvoicesEndDateAtom);
  const [amount, setAmount] = useAtom(filterInvoicesAmountAtom);
  const [paymentMethod, setPaymentMethod] = useAtom(
    filterInvoicesPaymentMethodAtom
  );
  const icon = <CheckBoxOutlineBlankIcon fontSize='small' />;
  const checkedIcon = <CheckBoxIcon fontSize='small' />;
  console.log('amount', amount);

  const { data: searchEmployee } = useGetEmployeesSearch(query);

  const employeesList =
    searchEmployee?.results?.map((employee) => ({
      label: employee.name,
      id: employee.id,
    })) || [];
  return (
    <Box
      sx={{
        borderLeft: (theme) => `1px solid ${theme.palette.grey[400]}`,
        borderBottom: (theme) => `1px solid ${theme.palette.grey[400]}`,
        boxShadow: (theme) => theme.shadows[9],
        backgroundColor: (theme) => theme.palette.background.paper,
        height: 'calc(100vh - 120px)',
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
      <Box sx={{ display: 'flex', alignItems: 'center', p: 2 }}>
        <CloseSvg
          sx={{ mr: 2, width: '24px', cursor: 'pointer' }}
          onClick={() => {
            setOpenFilter(false);
          }}
        />
        <H5>Filter</H5>
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 2 }}>
        <Box sx={{ display: 'flex' }} justifyContent='space-between'>
          <Box sx={{ display: 'flex', flexDirection: 'column' }} mr={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              From amount
            </Body2>
            <InputText
              sx={{
                '& .MuiInputBase-input': {
                  backgroundColor: '#F7F7F9',
                  border: '1px solid #E0E0E0 ',
                },
                '& .MuiInputBase-root': {
                  border: '1px solid #E0E0E0 ',
                },
                '& .MuiInputBase-root:hover': {
                  border: '1px solid #E0E0E0 ',
                },
                '& .MuiInputBase-input::placeholder': {
                  fontSize: '13px',
                  fontWeight: '500 !important',
                },
              }}
              size='small'
              placeholder='e.g. AED 30.00'
              value={amount.fromAmount}
              id='businessCost'
              onChange={(e) =>
                setAmount({ ...amount, fromAmount: e.target.value })
              }
              type='number'
              inputProps={{
                min: 0,
              }}
            />
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column' }}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              To amount
            </Body2>
            <InputText
              sx={{
                '& .MuiInputBase-input': {
                  backgroundColor: '#F7F7F9',
                  border: '1px solid #E0E0E0 ',
                },
                '& .MuiInputBase-root': {
                  border: '1px solid #E0E0E0 ',
                },
                '& .MuiInputBase-root:hover': {
                  border: '1px solid #E0E0E0 ',
                },
                '& .MuiInputBase-input::placeholder': {
                  fontSize: '13px',
                  fontWeight: '500 !important',
                },
              }}
              size='small'
              placeholder='e.g. AED 30.00'
              value={amount.toAmount}
              id='price'
              onChange={(e) =>
                setAmount({ ...amount, toAmount: e.target.value })
              }
              type='number'
              inputProps={{
                min: 0,
              }}
            />
          </Box>
        </Box>
        <Grid item mt={3}>
          <Body2
            sx={{
              color: (theme) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            Status
          </Body2>
          <Select
            sx={{
              '& .MuiSelect-select': {
                backgroundColor: '#F7F7F9',
                marginRight: 0,
              },
            }}
            name='currencyType'
            id='currencyType'
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
            }}
            fullWidth
          >
            {['open', 'close', 'void'].map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </Select>
        </Grid>
        <Grid item mt={3}>
          <Body2
            sx={{
              color: (theme) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            Payment Method
          </Body2>
          <Select
            sx={{
              '& .MuiSelect-select': {
                backgroundColor: '#F7F7F9',
                marginRight: 0,
              },
            }}
            name='currencyType'
            id='currencyType'
            value={paymentMethod}
            onChange={(e) => {
              setPaymentMethod(e.target.value);
            }}
            fullWidth
          >
            {[
              'Cash',
              'Bank',
              'Cheque',
              'Credit Card',
              'Master Card',
              'Visa Card',
              'American Express',
            ].map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </Select>
        </Grid>
        <Box display='flex' flexDirection='column'>
          <Grid item mt={3}>
            <Body2
              sx={{
                color: (theme) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Start Sale Date
            </Body2>
            <StyledDatePicker
              sx={{
                '& .MuiInputBase-root input': {
                  padding: '11px 14px',
                },
              }}
              value={startDate}
              onChange={(date) => {
                setStartDate(date);
              }}
              renderInput={(params) => <TextField {...params} />}
            />
          </Grid>
          <Grid item mt={2}>
            <Body2
              sx={{
                color: (theme) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              End Sale Date
            </Body2>
            <StyledDatePicker
              sx={{
                '& .MuiInputBase-root input': {
                  padding: '11px 14px',
                },
              }}
              value={endDate}
              onChange={(date) => {
                setEndDate(date);
              }}
              renderInput={(params) => <TextField {...params} />}
            />
          </Grid>
        </Box>
        <Grid item mt={3}>
          <Body2
            sx={{
              color: (theme) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            Includes Employee
          </Body2>
          <Autocomplete
            value={selectedEmployeeItems}
            onChange={(event, value) => {
              const lastSelectedItem = value[value.length - 1];
              const isAlreadySelected = selectedEmployeeItems.some(
                (item) => item.id === lastSelectedItem.id
              );

              if (isAlreadySelected) {
                // If the item is already selected, deselect it
                setSelectedEmployeeItems((prevSelectedItems) =>
                  prevSelectedItems.filter(
                    (item) => item.id !== lastSelectedItem.id
                  )
                );
              } else {
                // If the item is not selected, select it
                setSelectedEmployeeItems((prevSelectedItems) => [
                  ...prevSelectedItems,
                  lastSelectedItem,
                ]);
              }
            }}
            sx={{
              '& .MuiAutocomplete-endAdornment': {
                height: 'unset',
              },
            }}
            multiple
            id='checkboxes-tags-demo'
            options={employeesList}
            disableCloseOnSelect
            getOptionLabel={(option) => option.label}
            renderOption={(props, option, { selected }) => (
              <li {...props} style={{ backgroundColor: '#F7F7F9' }}>
                <Checkbox
                  icon={icon}
                  checkedIcon={checkedIcon}
                  style={{ marginRight: 8 }}
                  checked={selectedEmployeeItems.some(
                    (item) => item.id === option.id
                  )}
                />
                {option.label}
              </li>
            )}
            renderInput={(params) => (
              <TextField
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                {...params}
                placeholder='Employee'
                sx={{
                  backgroundColor: '#F7F7F9',
                }}
              />
            )}
            renderTags={() => null}
          />
        </Grid>
      </Box>
    </Box>
  );
};

const StyledDatePicker = styled(DatePicker)({
  '& .MuiInputBase-root': {
    backgroundColor: '#F7F7F9',
    height: '45px',
  },
  '& .MuiInputBase-root input': {
    padding: '11px 14px',
  },
  '& .MuiButtonBase-root': {
    padding: '4px',
  },
});
