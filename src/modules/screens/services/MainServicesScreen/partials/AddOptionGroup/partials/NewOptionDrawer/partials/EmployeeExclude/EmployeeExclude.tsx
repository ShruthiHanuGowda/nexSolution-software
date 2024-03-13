import { useState } from 'react';
import { useGetEmployeesSearch } from 'apis/Service/serviceApis';
import { useAtom } from 'jotai';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Autocomplete, Box, Grid } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';

import { optionServiceAtom } from '../../../..';

import { EmployeeItem } from './partials/EmployeeItem/EmployeeItem';

export const EmployeeExclude = (props: any) => {
  const { someEmployee } = props;
  const [query, setQuery] = useState('');
  const [newOption, setNewOption] = useAtom(optionServiceAtom);

  const { data: searchEmployee } = useGetEmployeesSearch(query, BRANCH_ID);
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
                  setNewOption((prevOption) => ({
                    ...prevOption,
                    options: prevOption.options.map((option, index) =>
                      index === 0
                        ? {
                            ...option,
                            excludeEmployees: {
                              isActive: true,
                              employees: [
                                ...prevOption.options[0].excludeEmployees
                                  .employees,
                                newValue.id,
                              ],
                            },
                          }
                        : option
                    ),
                  }));
                }}
                renderInput={(params) => (
                  <InputText
                    {...params}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder='Search services...'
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
              {newOption?.options[0]?.excludeEmployees?.employees?.map(
                (employee) => (
                  <EmployeeItem employee={employee} key={employee} />
                )
              )}
            </Grid>
          </Grid>
        </Grid>
      ) : null}
    </>
  );
};
