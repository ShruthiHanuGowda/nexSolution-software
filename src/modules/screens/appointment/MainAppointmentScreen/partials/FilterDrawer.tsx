import { useState } from 'react';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import Autocomplete from '@mui/material/Autocomplete';
import Checkbox from '@mui/material/Checkbox';
import TextField from '@mui/material/TextField';
import { useFetchCategoriesQuery } from 'apis/Category/categoryApi';
import { useGetResourcesGroups } from 'apis/Resource/resourseApi';
import { useGetEmployeesSearch } from 'apis/Service/serviceApis';
import { atom, useAtom, useSetAtom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

import {
  Box,
  Button,
  Divider,
  FormControlLabel,
  H5,
  Switch,
} from '@flyksoft/design/components';
type FilterDrawerProps = {
  onClose: () => void;
};
interface AppointmentFilter {
  employeeIds: string[];
  resourceIds: string[];
  employeeCategoryIds: string[];
  startDate: string;
  endDate: string;
}

const icon = <CheckBoxOutlineBlankIcon fontSize='small' />;
const checkedIcon = <CheckBoxIcon fontSize='small' />;
export const selectedEmployeeAppointmentsAtom = atom([]);
export const agendaFilterAtom = atom(false);

export const appointmentsFilter = atom<AppointmentFilter>({
  employeeIds: [],
  resourceIds: [],
  employeeCategoryIds: [],
  startDate: '2024-04-01',
  endDate: '2024-06-30',
});
export const selectedEmployeeItemsAtom = atomWithStorage('selectedItems', []);
export const selectedCategoriesItemsAtom = atomWithStorage(
  'selectedCatItems',
  []
);
export const FilterDrawer = (props: FilterDrawerProps) => {
  const setEmployees = useSetAtom(selectedEmployeeAppointmentsAtom);
  const [selectedItems, setSelectedItems] = useAtom(selectedEmployeeItemsAtom);
  const [selectedSourceItems, setSelectedSourseItems] = useState([]);
  const [agenda, setAgenda] = useAtom(agendaFilterAtom);

  const [appointmentFilter, setAppointmentFilter] = useAtom(appointmentsFilter);

  const [selectedCatItems, setSelectedCatItems] = useAtom(
    selectedCategoriesItemsAtom
  );

  const { data: searchEmployee } = useGetEmployeesSearch(' ');
  const { data: categories } = useFetchCategoriesQuery('employee');
  const { data: resourcesGroups } = useGetResourcesGroups();
  const employeesList =
    searchEmployee?.results?.map((employee) => ({
      label: employee.name,
      id: employee.id,
    })) || [];

  const categoriesList =
    categories?.data?.results?.map((cat) => ({
      label: cat.name,
      id: cat.id,
    })) || [];
  const resourcesList =
    resourcesGroups?.results?.map((resource) => ({
      label: resource.name,
      id: resource.id,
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
      <Box>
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
      <Autocomplete
        value={selectedCatItems}
        sx={{
          p: 3,
          pt: 1,
          '&.MuiAutocomplete-root': {
            height: 'unset',
          },
        }}
        multiple
        id='checkboxes-tags-demo'
        options={categoriesList}
        disableCloseOnSelect
        getOptionLabel={(option) => option.label}
        onChange={(event, value) => {
          const lastSelectedItem = value[value.length - 1];
          const isAlreadySelected = selectedCatItems.some(
            (item) => item.id === lastSelectedItem.id
          );

          if (isAlreadySelected) {
            // If the item is already selected, deselect it
            setSelectedCatItems((prevSelectedItems) =>
              prevSelectedItems.filter(
                (item) => item.id !== lastSelectedItem.id
              )
            );
          } else {
            // If the item is not selected, select it
            setSelectedCatItems((prevSelectedItems) => [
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
              checked={selectedCatItems.some((item) => item.id === option.id)}
            />
            {option.label}
          </li>
        )}
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder='Category'
            sx={{
              backgroundColor: '#F7F7F9',
            }}
          />
        )}
        renderTags={() => null}
      />
      <Autocomplete
        value={selectedSourceItems}
        sx={{
          p: 3,
          pt: 1,
          '&.MuiAutocomplete-root': {
            height: 'unset',
          },
        }}
        multiple
        id='checkboxes-tags-demo'
        options={resourcesList}
        disableCloseOnSelect
        getOptionLabel={(option) => option.label}
        onChange={(event, value) => {
          const lastSelectedItem = value[value.length - 1];
          const isAlreadySelected = selectedSourceItems.some(
            (item) => item.id === lastSelectedItem.id
          );

          if (isAlreadySelected) {
            // If the item is already selected, deselect it
            setSelectedSourseItems((prevSelectedItems) =>
              prevSelectedItems.filter(
                (item) => item.id !== lastSelectedItem.id
              )
            );
          } else {
            // If the item is not selected, select it
            setSelectedSourseItems((prevSelectedItems) => [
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
              checked={selectedSourceItems.some(
                (item) => item.id === option.id
              )}
            />
            {option.label}
          </li>
        )}
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder='Resources'
            sx={{
              backgroundColor: '#F7F7F9',
            }}
          />
        )}
        renderTags={() => null}
      />

      <FormControlLabel
        sx={{
          p: 3,
          alignContent: 'center',
          '& .MuiTypography-root': {
            fontSize: '14px',
            fontWeight: 600,
          },
        }}
        control={
          <Switch
            size='medium'
            checked={agenda}
            onChange={() => setAgenda(!agenda)}
          />
        }
        label='Agenda'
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
            setAppointmentFilter({
              ...appointmentFilter,
              employeeIds: selectedItems.map((item) => item.id),
              employeeCategoryIds: selectedCatItems.map((item) => item.id),
              resourceIds: selectedSourceItems.map((item) => item.id),
            });
            props.onClose();
          }}
        >
          Apply
        </Button>
      </Box>
    </Box>
  );
};
