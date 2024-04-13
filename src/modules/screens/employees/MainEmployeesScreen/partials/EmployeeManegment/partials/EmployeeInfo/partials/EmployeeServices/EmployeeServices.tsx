import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { InputBase } from '@mui/material';
import { useGetEmployeeServices } from 'apis/Employee/EmployeeApis';
import { useUpdateEmployeesService } from 'apis/Service/serviceApis';

import {
  Body1,
  Box,
  ButtonBase,
  FormControlLabel,
  Switch,
} from '@flyksoft/design';
import { BRANCH_ID } from '@flyksoft/helpers/constants';

export const EmployeeServices = () => {
  const { id } = useParams();
  const { data: employeeServices } = useGetEmployeeServices(id);
  const updateEmployeeServiceMutation = useUpdateEmployeesService(BRANCH_ID);

  const [selectedService, setSelectedService] = useState();
  return (
    <>
      {employeeServices?.results?.map((cat) => (
        <>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Body1 sx={{ fontWeight: 600 }}>{cat?.categoryName}</Body1>
            <ButtonBase>
              <Body1
                sx={{
                  color: (theme) => theme.palette.primary.main,
                  fontWeight: 600,
                }}
              >
                Enable All
              </Body1>
            </ButtonBase>
          </Box>
          {cat?.services?.map((item) => (
            <Box
              sx={{
                backgroundColor: (theme) => theme.palette.background.paper,
                borderRadius: (theme) => theme.spacing(3),
                border: (theme) => `1px solid ${theme.palette.grey[300]}`,
                boxShadow: (theme) => theme.shadows[17],
                mt: 2.5,
                mb: 2,
                px: 4,
                pt: 2,
                pb: 3,
              }}
            >
              <FormControlLabel
                sx={{
                  alignItems: 'center',
                  '& .MuiTypography-root': {
                    fontSize: '16px',
                    fontWeight: 500,
                  },
                }}
                control={
                  <Switch
                    sx={{ mr: 3 }}
                    size='medium'
                    checked={item.isActive}
                    onChange={() => {
                      // setSelectedService(item)
                      updateEmployeeServiceMutation({
                        employeeId: id,
                        updatedService: {
                          items: [
                            {
                              isActive: true,
                              service: item?.service?.id,
                              duration: item?.service?.duration,
                              price: item?.service?.price,
                              enableOnlineBooking:
                                item?.service?.enableOnlineBooking,
                            },
                          ],
                        },
                      });
                    }}
                  />
                }
                label={item?.service?.name}
              />
              <Box sx={{ display: 'grid', gap: 4, mt: 4, pl: 9.5 }}>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <Body1>Duration </Body1>
                  <InputBase
                    size='small'
                    placeholder='Enter Duration in min'
                    name='duration'
                    id='duration'
                    value={item.duration}
                    sx={{
                      width: 100,
                      border: 'none',
                      borderBottom: '1px solid',
                      '& .MuiInputBase-input': {
                        textAlign: 'center',
                      },
                    }}
                  />
                </Box>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <Body1>Price</Body1>
                  <InputBase
                    size='small'
                    placeholder='Enter Duration in min'
                    name='duration'
                    id='duration'
                    value={item.price}
                    sx={{
                      width: 100,
                      border: 'none',
                      borderBottom: '1px solid',
                      '& .MuiInputBase-input': {
                        textAlign: 'center',
                      },
                    }}
                  />
                </Box>
                <Body1>Additional Option</Body1>
              </Box>
            </Box>
          ))}
        </>
      ))}
    </>
  );
};
