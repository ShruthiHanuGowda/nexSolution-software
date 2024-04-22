import { useState } from 'react';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import Autocomplete from '@mui/material/Autocomplete';
import Checkbox from '@mui/material/Checkbox';
import TextField from '@mui/material/TextField';
import { useGetEmployeesSearch } from 'apis/Service/serviceApis';
import { atom, useAtom } from 'jotai';

import { Box, Button, Divider, H5 } from '@flyksoft/design/components';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
type FilterDrawerProps = {
  onClose: () => void;
};

const icon = <CheckBoxOutlineBlankIcon fontSize='small' />;
const checkedIcon = <CheckBoxIcon fontSize='small' />;
export const selectedEmployeeAppointmentsAtom = atom([]);
export const FilterDrawer = (props: FilterDrawerProps) => {
  const [employeeQuery, setEmployeeQuery] = useState(' ');
  const [employees, setEmployees] = useAtom(selectedEmployeeAppointmentsAtom);
  const [selectedItems, setSelectedItems] = useState(employees);

  const { data: searchEmployee } = useGetEmployeesSearch(
    employeeQuery,
    BRANCH_ID
  );
  console.log('selectedItems', selectedItems);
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
      <Box
      // sx={{ flex: 1 }}
      >
        <H5 sx={{ p: 3 }}>Filter</H5>
        <Divider />
      </Box>
      <Autocomplete
        value={selectedItems}
        sx={{
          p: 3,
          '&.MuiAutocomplete-root': {
            height: 'unset',
          },
        }}
        multiple
        id='checkboxes-tags-demo'
        options={employeesList}
        disableCloseOnSelect
        getOptionLabel={(option) => option.label}
        onChange={(event, value) => {
          const lastSelectedItem = value[value.length - 1];
          const isAlreadySelected = selectedItems.some(
            (item) => item.id === lastSelectedItem.id
          );

          if (isAlreadySelected) {
            // If the item is already selected, deselect it
            setSelectedItems((prevSelectedItems) =>
              prevSelectedItems.filter(
                (item) => item.id !== lastSelectedItem.id
              )
            );
          } else {
            // If the item is not selected, select it
            setSelectedItems((prevSelectedItems) => [
              ...prevSelectedItems,
              lastSelectedItem,
            ]);
          }
        }}
        renderOption={(props, option, { selected }) => (
          <li {...props} style={{ backgroundColor: '#F7F7F9' }}>
            <Checkbox
              icon={icon}
              checkedIcon={checkedIcon}
              style={{ marginRight: 8 }}
              checked={selectedItems.some((item) => item.id === option.id)}
            />
            {option.label}
          </li>
        )}
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder='Employee'
            sx={{
              backgroundColor: '#F7F7F9',
            }}
          />
        )}
        renderTags={() => null}
      />
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          gap: 2,
          py: 4,
          mt: 'auto',
        }}
      >
        <Button onClick={() => props.onClose()} variant='outlined'>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
          onClick={() => {
            setEmployees(selectedItems);
            props.onClose();
          }}
        >
          Apply
        </Button>
      </Box>
    </Box>
  );
};
