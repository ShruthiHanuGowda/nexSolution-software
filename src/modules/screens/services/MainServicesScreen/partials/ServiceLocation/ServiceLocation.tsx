import { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { FormControlLabel, Switch } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';

export const ServiceLocation = () => {
  const theme = useTheme();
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
      {serviceLocations.map((location) => (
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
                color: location.selected ? '#101010' : '#808080',
              }}
              control={
                <Switch
                  checked={location.selected}
                  onChange={() => handleLocationSelection(location.id)}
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
            <Body2 sx={{ color: location.selected ? '#101010' : '#808080' }}>
              Price
            </Body2>
            <Body2
              pl={4}
              fontWeight={500}
              fontSize={16}
              sx={{
                borderBottom: (theme) => `2px solid ${theme.palette.grey[300]}`,
                color: location.selected ? '#101010' : '#808080',
              }}
            >
              {location.price}
            </Body2>
          </Grid>
        </Grid>
      ))}
    </Grid>
  );
};
