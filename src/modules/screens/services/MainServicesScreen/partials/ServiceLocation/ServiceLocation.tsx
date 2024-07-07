import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { useTheme } from '@mui/system';
import {
  useGetServiceLocations,
  useUpdateServiceLocation,
} from 'apis/Service/serviceApis';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  FormControlLabel,
  Grid,
  Switch,
} from '@flyksoft/design/components/importer';

export const ServiceLocation = () => {
  const theme = useTheme();
  const { id } = useParams();
  const { t } = useTranslation();
  const { data: locations } = useGetServiceLocations(id);
  const updateLocation = useUpdateServiceLocation(id);

  const [serviceLocations, setServiceLocations] = useState([
    {
      id: 1,
      name: 'Beautiful Minds Salon(Main)',
      price: 'AED 25.00',
      selected: true,
    },
    {
      id: 2,
      name: 'Beautiful Minds Salon Business Bay',
      price: 'AED 25.00',
      selected: false,
    },
  ]);
  function handleLocationSelection(ID: number) {
    setServiceLocations((prevState) =>
      prevState.map((loc) => {
        if (loc.id === ID) {
          return {
            ...loc,
            selected: !loc.selected,
          };
        } else return loc;
      })
    );
  }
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
      {locations?.results?.map((location) => (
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
        >
          <Grid item mt={2}>
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '16px',
                  fontWeight: 600,
                },
                color: location.isActive ? '#101010' : '#808080',
              }}
              control={
                <Switch
                  checked={location.isActive}
                  onChange={() =>
                    updateLocation.mutate({
                      branch: location.id,
                      isActive: true,
                      price: location.price,
                    })
                  }
                  name={location.name}
                />
              }
              label={location.name}
            />
          </Grid>
          <Grid
            item
            mt={2}
            sx={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <Body2 sx={{ color: location.isActive ? '#101010' : '#808080' }}>
              {t('Price')}
            </Body2>
            <Body2
              pl={4}
              fontWeight={500}
              fontSize={16}
              sx={{
                borderBottom: (theme) => `2px solid ${theme.palette.grey[300]}`,
                color: location.isActive ? '#101010' : '#808080',
              }}
            >
              {location.currencyType} {location.price}
            </Body2>
          </Grid>
        </Grid>
      ))}
    </Grid>
  );
};
