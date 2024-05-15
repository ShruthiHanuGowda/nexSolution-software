import { FunctionComponent, useMemo, useState } from 'react';
import {
  Autocomplete,
  Box,
  ListItem,
  ListItemText,
  TextField,
} from '@mui/material';
import { useGetAllServices } from 'apis/Service/serviceApis';
import { useFormikContext } from 'formik';
import { TMembership, TMembershipItem } from 'types/membership';
import { TService } from 'types/TService';

import { Body2, List } from '@flyksoft/design/components';

type TServiceWithParent = Omit<TService, 'services'> & { parent: string };

interface Props {
  item: TMembershipItem;
}

const AddNewItem: FunctionComponent<Props> = ({ item }) => {
  const [addNew, setAddNew] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const formik = useFormikContext<TMembership>();
  const { data: allServices } = useGetAllServices();
  const flatedAllServices = useMemo(() => {
    if (!allServices?.results) {
      return [];
    }
    return allServices!.results!.reduce<TServiceWithParent[]>(
      (acc, cur) => [
        ...acc,
        ...cur.services.map(
          (x) => ({ ...x, parent: cur.name }) as TServiceWithParent
        ),
      ],
      []
    );
  }, [allServices?.results]);

  return (
    <>
      {!addNew ? (
        <Box
          display='flex'
          sx={{ mt: 1, height: '100%' }}
          flexDirection='column'
          justifySelf='center'
        >
          <Body2
            sx={{
              color: (theme) => theme.palette.primary.main,
              cursor: 'pointer',
            }}
            onClick={() => setAddNew(true)}
          >
            Add service to group
          </Body2>
        </Box>
      ) : (
        <Autocomplete
          sx={{
            mb: 3,
          }}
          options={
            flatedAllServices.filter((x) => {
              if (item.services.find((y) => y.id === x.id)) {
                return false;
              }
              return true;
            }) || []
          }
          getOptionLabel={(option) =>
            typeof option === 'string' ? option : option.name
          }
          inputMode='search'
          inputValue={inputValue}
          onInputChange={(e, v) => setInputValue(v)}
          value={null}
          onChange={(e, value) => {
            if (item.services.find((x) => x.id === value?.id)) {
              return;
            }

            const filtereditems = formik.values.items.filter(
              (x) => x.id !== item.id
            );

            const itemNewServices = item.services.concat(value!);
            formik.setFieldValue('items', [
              ...filtereditems,
              { ...item, services: itemNewServices },
            ]);
            setInputValue('');
            setAddNew(false);
          }}
          ListboxComponent={(props) => (
            <List {...props} style={{ maxHeight: 300, overflow: 'auto' }} />
          )}
          renderOption={(props, option) => (
            <ListItem {...props}>
              <ListItemText primary={option.name} />
            </ListItem>
          )}
          groupBy={(option) => option.parent}
          renderInput={(params) => <TextField {...params} label='Search' />}
        />
      )}
    </>
  );
};

export default AddNewItem;
