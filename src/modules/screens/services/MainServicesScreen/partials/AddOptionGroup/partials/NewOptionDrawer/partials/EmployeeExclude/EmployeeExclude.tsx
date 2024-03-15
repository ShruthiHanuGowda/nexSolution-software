import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  useGetEmployeesSearch,
  useGetServicesCustomization,
} from 'apis/Service/serviceApis';
import { useAtom } from 'jotai';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Autocomplete, Box, Grid } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';

import { optionServiceAtom } from '../../../..';

import { EmployeeItem } from './partials';

export const EmployeeExclude = (props: any) => {
  const { someEmployee } = props;
  const [query, setQuery] = useState('');
  const [newOption, setNewOption] = useAtom(optionServiceAtom);
  const { id } = useParams();

  const { data: searchEmployee } = useGetEmployeesSearch(query, BRANCH_ID);

  const { data: serviceCustomization } = useGetServicesCustomization(
    BRANCH_ID,
    id!
  );
  const [excludedEmployees, setExcludedEmployees] = useState([]);
  useEffect(() => {
    if (serviceCustomization) {
      setExcludedEmployees(
        serviceCustomization.options[0]?.excludeEmployees?.employees.map(
          ({ id, name }) => ({ id, label: name })
        ) || []
      );
    }
  }, [serviceCustomization]);

  const employeesList =
    searchEmployee?.results?.map((employee) => ({
      label: employee.name,
      id: employee.id,
    })) || [];
  return (
    <>
      {someEmployee ? (
        <Grid container direction='column'>
          <Box
            display='flex'
            sx={{
              mt: 1,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
            flexDirection='row'
          >
            <AddSquare
              style={{ cursor: 'pointer', width: '14px', height: '14px' }}
              onClick={() => console.log('ads')}
            />{' '}
            <Body2
              alignItems='center'
              justifyContent='center'
              display='flex'
              fontSize={14}
              fontWeight={400}
              sx={{
                ml: 1,
                color: (theme: any) => theme.palette.primary.main,
                cursor: 'pointer',
              }}
              onClick={() => console.log('sdf')}
            >
              Select employee to exclude
            </Body2>
          </Box>
          <Grid item>
            {someEmployee && (
              <Autocomplete
                disablePortal
                id='combo-box-demo'
                options={employeesList}
                sx={{ width: 300 }}
                onChange={(event, newValue) => {
                  console.log(
                    'excludedEmployees vvvv',
                    excludedEmployees?.map((em) => em.id)
                  );
                  setNewOption((prevOption) => ({
                    ...prevOption,
                    options: prevOption.options.map((option, index) =>
                      index === 0
                        ? {
                            ...option,
                            excludeEmployees: {
                              isActive: true,
                              employees: excludedEmployees?.map((em) => em.id),
                            },
                          }
                        : option
                    ),
                  }));
                  setExcludedEmployees((prevEmployees) => {
                    const employeeExists = prevEmployees.some(
                      (employee) => employee.id === newValue.id
                    );

                    if (!employeeExists) {
                      return [...prevEmployees, newValue];
                    }

                    return prevEmployees;
                  });
                }}
                renderInput={(params) => (
                  <InputText
                    {...params}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder='Search employee...'
                    sx={{
                      '& .MuiAutocomplete-endAdornment': {
                        display: 'none',
                      },
                    }}
                    label='employee'
                  />
                )}
              />
            )}
            <Grid mt={4}>
              {excludedEmployees.map((employee) => (
                <EmployeeItem
                  employee={employee}
                  key={employee.id}
                  excludedEmployees={excludedEmployees}
                  onRemoveEmployee={setExcludedEmployees}
                />
              ))}
            </Grid>
          </Grid>
        </Grid>
      ) : null}
    </>
  );
};
