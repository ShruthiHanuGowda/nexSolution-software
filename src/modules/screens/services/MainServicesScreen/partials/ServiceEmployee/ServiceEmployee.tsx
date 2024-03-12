import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTheme } from '@mui/material';
import {
  useGetServicesEmployeeQuery,
  useUpdateEmployeesService,
} from 'apis/Service/serviceApis';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  Box,
  FormControlLabel,
  Grid,
  Switch,
} from '@flyksoft/design/components/importer';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';

interface settingOpt {
  id: number;
  duration: string;
  price: string;
  lable: string;
  additionalOptionActive: boolean;
}

export const ServiceEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: servicesEmployee } = useGetServicesEmployeeQuery(
    BRANCH_ID,
    id!
  );
  const theme = useTheme();
  const updateEmployeeServiceMutation = useUpdateEmployeesService(BRANCH_ID);

  const toggleActiveService = (employeeId: string) => {
    // const selectedEmployee = servicesEmployee.results.find(
    //   (item) => item?.employee?.id === id
    // );
    const newService = {
      items: [
        {
          isActive: true,
          service: id,
          duration: 0,
          processingTime: 0,
          finishingTime: 0,
          price: 0,
          enableOnlineBooking: true,
        },
      ],
    };
    // console.log('newService', newService, id);
    // console.log('selectedEmployee', selectedEmployee);
    updateEmployeeServiceMutation({
      employeeId: employeeId,
      updatedService: newService,
    });
  };
  console.log('servicesEmployee', servicesEmployee);

  const [visibleAdditionalOptions, setVisibleAdditionalOptions] = useState([]);
  const toggleAdditionalOptionsVisibility = (employeeId) => {
    setVisibleAdditionalOptions((prevState) => {
      if (prevState.includes(employeeId)) {
        // If the ID is already in the array, remove it
        return prevState.filter((id) => id !== employeeId);
      } else {
        // If the ID is not in the array, add it
        return [...prevState, employeeId];
      }
    });
  };
  console.log('visibleAdditionalOptions', visibleAdditionalOptions);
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
      {servicesEmployee?.results?.map((employee) => (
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
                  onChange={() => toggleActiveService(employee.employee.id)}
                  name='Saniya-V'
                />
              }
              label={employee?.employee?.name}
            />
          </Grid>
          <Grid container justifyContent='space-between' direction='row' mb={4}>
            <Grid item ml={6}>
              <Body2 fontSize={16} fontWeight={500}>
                Duration
              </Body2>
            </Grid>
            <Grid item>
              {/* <InputText label='45min' value="45min" variant='standard' placeholder="hello" /> */}
              <Body2
                pl={4}
                fontSize={16}
                fontWeight={500}
                sx={{
                  borderBottom: (theme) =>
                    `2px solid ${theme.palette.grey[300]}`,
                }}
              >
                {employee.duration}
              </Body2>
            </Grid>
          </Grid>
          <Grid container justifyContent='space-between' mb={4}>
            <Grid item ml={6}>
              <Body2 fontSize={16} fontWeight={500}>
                Price
              </Body2>
            </Grid>
            <Grid item>
              <Body2
                pl={4}
                fontWeight={500}
                fontSize={16}
                sx={{
                  borderBottom: (theme) =>
                    `2px solid ${theme.palette.grey[300]}`,
                }}
              >
                AED {employee.price}
              </Body2>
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
                Additional Option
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
                  Enable in online booking
                </Body2>
                <FormControlLabel
                  sx={{
                    '& .MuiTypography-root': {
                      fontSize: '16px',
                      fontWeight: 600,
                    },
                  }}
                  control={
                    <Switch
                      // checked={proccesingTime}
                      // onChange={handleProccesChange}
                      name='Saniya-V'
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
                <Body2 fontSize={15} fontWeigh={500}>
                  Online booking
                </Body2>
                <Body2
                  fontWeigh={600}
                  fontSize={14}
                  sx={{ color: '#5546A0', cursor: 'pointer' }}
                >
                  Direct link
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
          Add New Employee
        </Body2>
      </Box>
    </Grid>
  );
};
