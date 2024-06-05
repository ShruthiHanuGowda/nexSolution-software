import {
  Body2,
  InputText,
} from '@flyksoft/design/components';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { AddSquare } from '@flyksoft/icons/svg';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import { MenuMultipleChoiceGrouped } from '@flyksoft/modules/Components/MenuMultipleChoiceGrouped/MenuMultipleChoiceGrouped';
import { MenuItem, Select } from '@mui/material';
import { useGetServicesQuery } from 'apis';
import { useAtom } from 'jotai';
import { useRef, useState } from 'react';
import { IOption } from 'types/menuGroupTypes';
import { pointSettingAtom } from '../../pointSetting';

export const GetServiceTier = () => {
  const [service, setService] = useState<string>('');
  const [pointsSettingInfo, setPointSettingInfo] = useAtom(pointSettingAtom);
  const boxRef = useRef(null);
  const { data: Services, isLoading: getServicesLoading } =
    useGetServicesQuery();

  console.log('service: ', service);

  const handleServiceChange = (value: IOption, srvID: string) => {
    setService(value.name);
    setPointSettingInfo(prevState => {
      return {
        ...prevState,
        services: prevState.services.map((srv) => {
          if (srv.id === srvID) {
            return {
              ...srv,
              service: value,
            }
          } else return srv
        })
      }
    })
  };

  const handleOpenTierMenue = (value: string, srvID: string) => {
    setService(value);
    setPointSettingInfo(prevState => {
      return {
        ...prevState,
        services: prevState.services.map((srv) => {
          if (srv.id === srvID) {
            return {
              ...srv,
              menue: true,
            }
          } else return srv
        })
      }
    })
  }

  const handleCloseTierMenue = (srvID: string) => {
    setService('');
    setPointSettingInfo(prevState => {
      return {
        ...prevState,
        services: prevState.services.map((srv) => {
          if (srv.id === srvID) {
            return {
              ...srv,
              menue: false,
            }
          } else return srv
        })
      }
    })
  }

  const handlePointsChange = (value: number, srvID: string) => {
    setPointSettingInfo(prevState => {
      return {
        ...prevState,
        services: prevState.services.map((srv) => {
          if (srv.id === srvID) {
            return {
              ...srv,
              points: value
            }
          } else return srv
        })
      }
    })
  }

  const handleAddServiceToPointSettingInfo = () => {
    setPointSettingInfo(prevState => {
      return {
        ...prevState,
        services: [...prevState.services, {
          service: {
            name: '',
            id: Math.floor(Math.random() * 1000000).toString(),
            price: 0,
            currencyType: 'AED',
          },
          points: 1,
          id: Math.floor(Math.random() * 1000000).toString(),
          menue: false,
        }
        ]
      }
    })
  }

  return (
    <Grid container mb={2} justifyContent={"flex-start"}>
      {
        pointsSettingInfo?.services?.map((srv) => {
          return (
            <Grid container ml={8} mt={4}>
              <Grid lg={3} item mr={2} >
                <Body2 fontWeight={500} fontSize={13}>
                  Points
                </Body2>
                <InputText
                  placeholder='e.g 100'
                  sx={{
                    width: '100%',
                    '& .MuiInputBase-root': {
                      backgroundColor: (theme) => theme.palette.background.paper,
                      boxShadow: (theme) => theme.shadows[11],
                      '& input ': {
                        padding: '8px 16px',
                      },
                    },
                  }}
                  type='number'
                  onChange={(e) => handlePointsChange(parseInt(e.target.value), srv.id)}
                />
              </Grid>
              <Grid lg={8} item ref={boxRef}>
                <Body2 fontWeight={500} fontSize={13}>
                  Service
                </Body2>
                <Select
                  onChange={(e) => {
                    handleOpenTierMenue(e.target.value, srv.id)
                  }}
                  value={service}
                  fullWidth
                >
                  {[
                    { value: 'Select service', lable: 'Select service' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
                  ))}
                </Select>
                {srv.menue &&
                  <Box mt={-8}>
                    <MenuMultipleChoiceGrouped
                      id='menu multipel addpackage section'
                      handleClose={() => handleCloseTierMenue(srv.id)}
                      boxRef={boxRef}
                      handleChange={(val: IOption) =>
                        handleServiceChange(val, srv.id)
                      }
                      selected={[srv.service]}
                      options={Services?.results}
                    />
                  </Box>
                }
              </Grid>
            </Grid>
          )
        })
      }
      <Box ml={8} mt={3}>
        <ClickText
          ClickIcon={<AddSquare />}
          text='Add tier'
          onClick={() => handleAddServiceToPointSettingInfo()}
        />
      </Box>
    </Grid >
  )
} 