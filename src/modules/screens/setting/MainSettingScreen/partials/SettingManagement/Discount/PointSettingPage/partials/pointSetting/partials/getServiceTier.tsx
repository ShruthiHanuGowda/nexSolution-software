import { useAtom } from 'jotai';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IOption } from 'types/menuGroupTypes';

import { Body2, InputText } from '@flyksoft/design/components';
import { Box, ButtonBase, Grid } from '@flyksoft/design/components/importer';
import { AddSquare, DeleteSvg } from '@flyksoft/icons/svg';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import SelectServices from '@flyksoft/modules/Components/SelectService/SelectService';
import { useGetServicesQuery } from 'apis/Service/serviceApis';
import { pointSettingAtom } from '../pointSetting';

export const GetServiceTier = () => {
  const boxRef = useRef(null);
  const [service, setService] = useState<string>('');
  const [pointsSettingInfo, setPointSettingInfo] = useAtom(pointSettingAtom);
  const { data: Services, isLoading: getServicesLoading } = useGetServicesQuery("");
  const { t } = useTranslation();
  const serviceList =
    Services?.results?.flatMap((item) =>
      item.services.map((service) => ({
        name: item.name,
        label: service.name,
        serviceID: service.id,
        price: service.price,
      }))
    ) || [];

  const handleServiceChange = (value: IOption, srvID: string) => {
    setService(value.name);
    setPointSettingInfo((prevState: any) => {
      return {
        ...prevState,
        services: prevState.services.map((srv) => {
          if (srv.id === srvID) {
            return {
              ...srv,
              service: value,
            };
          } else return srv;
        }),
      };
    });
  };

  const handlePointsChange = (value: number, srvID: string) => {
    setPointSettingInfo((prevState) => {
      return {
        ...prevState,
        services: prevState.services.map((srv) => {
          if (srv.id === srvID) {
            return {
              ...srv,
              points: value,
            };
          } else return srv;
        }),
      };
    });
  };

  const handleAddServiceToPointSettingInfo = () => {
    setPointSettingInfo((prevState: any) => {
      return {
        ...prevState,
        services: [
          ...prevState.services,
          {
            service: {
              name: '',
              id: Math.floor(Math.random() * 1000000).toString(),
              price: 0,
              currencyType: 'AED',
            },
            points: 1,
            id: Math.floor(Math.random() * 1000000).toString(),
            menue: false,
          },
        ],
      };
    });
  };

  const handleDeleteTier = (id) => {
    setPointSettingInfo((prevState) => {
      return {
        ...prevState,
        services: prevState.services.filter((srv) => srv.id !== id),
      };
    });
  };

  return (
    <Grid container mb={2} justifyContent={'flex-start'}>
      {pointsSettingInfo?.services?.map((srv) => {
        return (
          <Grid container ml={8} mt={4}>
            <Grid lg={3} item mr={2}>
              <Body2 mb={2} fontWeight={500} fontSize={13}>
                {t('Points')}
              </Body2>
              <InputText
                placeholder='e.g 100'
                sx={{
                  width: '100%',
                  '& .MuiInputBase-root': {
                    backgroundColor: (theme) => theme.palette.background.paper,
                    boxShadow: (theme) => theme.shadows[11],
                    '& input ': {
                      padding: '10px 16px',
                    },
                  },
                }}
                value={srv.points}
                type='number'
                onChange={(e) =>
                  handlePointsChange(parseInt(e.target.value), srv.id)
                }
              />
            </Grid>
            <Grid lg={7} item ref={boxRef}>
              <Body2 mb={2} fontWeight={500} fontSize={13}>
                {t('Service')}
              </Body2>
              {!getServicesLoading && (
                <SelectServices
                  inputValue={srv.service?.name || t('Select service')}
                  onSelect={(value: any) => handleServiceChange(value, srv.id)}
                  services={serviceList ?? []}
                />
              )}
            </Grid>
            <Grid
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
              }}
              lg={1}
            >
              <Body2 mb={2} fontWeight={500} fontSize={13}>
                &nbsp;
              </Body2>
              <Box>
                <ButtonBase onClick={() => handleDeleteTier(srv.id)}>
                  <DeleteSvg width={'80'} height={'80'} />
                </ButtonBase>
              </Box>
            </Grid>
          </Grid>
        );
      })}
      <Box ml={8} mt={3}>
        <ClickText
          ClickIcon={<AddSquare />}
          text='Add tier'
          onClick={() => handleAddServiceToPointSettingInfo()}
        />
      </Box>
    </Grid>
  );
};
