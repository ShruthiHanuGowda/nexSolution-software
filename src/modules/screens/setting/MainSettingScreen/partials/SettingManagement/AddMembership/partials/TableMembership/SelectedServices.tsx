import { FunctionComponent } from 'react';
import { Stack } from '@mui/material';
import { useFormikContext } from 'formik';
import { TMembership, TMembershipItem } from 'types/membership';

import { Body2 } from '@flyksoft/design';
import { TrashSvg } from '@flyksoft/icons/svg/common/TrashSvg';

interface Props {
  item: TMembershipItem;
}

const SelectedServices: FunctionComponent<Props> = ({ item }) => {
  const formik = useFormikContext<TMembership>();
  const deleteServiceOption = (serviceId: string) => {
    const otherItems = formik.values.items.filter((x) => x.id !== item.id);
    const itemNewServices = item.services.filter((x) => x.id !== serviceId);
    formik.setFieldValue('items', [
      ...otherItems,
      { ...item, services: itemNewServices },
    ]);
  };

  return (
    <>
      {item.services?.map((service, index) => {
        return (
          <Stack direction='row' gap='4px' sx={{ cursor: 'pointer' }}>
            {!!index && (
              <Body2 sx={{ color: '#808080' }} mr={1}>
                Or
              </Body2>
            )}
            <Stack direction='row' gap='4px' alignItems='center'>
              {service.name}

              <TrashSvg
                style={{ width: 14, height: 14 }}
                onClick={() => deleteServiceOption(service.id)}
                sx={{
                  width: '20px',
                  height: '20px',
                }}
              />
            </Stack>
          </Stack>
        );
      })}
    </>
  );
};

export default SelectedServices;
