import { useTheme } from '@mui/system';
import {
  IServiceLocations,
  useGetServiceLocations,
  useUpdateServiceLocation,
} from 'apis/Service/serviceApis';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { useDebounce } from 'react-use';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  FormControlLabel,
  Grid,
  Switch,
} from '@flyksoft/design/components/importer';
import { Skeleton, TextField } from '@mui/material';
import { useEffect, useState } from 'react';

export const ServiceLocation = () => {
  const theme = useTheme();
  const { id } = useParams();
  const { t } = useTranslation();
  const { isLoading, data: locations } = useGetServiceLocations(id!);
  const updateLocation = useUpdateServiceLocation(id!);

  const [state , setState] = useState<IServiceLocations["results"]|undefined>( undefined );
  const [updateList , setUpdateList] = useState<string[]>([]);
  const [loading ,setLoading] = useState<boolean>(false);

  const handleUpdate = async (e)=>{
    let locationId = e.target.id.split("_").at(-1);
    let isActive = document.querySelector<HTMLInputElement>("#location_switch_"+locationId)?.checked ?? false;
    let priceInput = document.querySelector<HTMLInputElement>("#location_input_"+locationId)?.value ?? 0;
    let price = Number(priceInput);
    setUpdateList([...updateList , locationId]);
    let newState: IServiceLocations['results'] = state?.map(s =>{
      if(s.id == locationId){
        s.isActive = isActive;
        s.price = price;
      }
      return s;
    }) ?? [];

    setState(newState);

  }
  
  useEffect(()=>{
    setState(locations?.results);

  }, [locations]);


  useDebounce(async ()=>{
    
    for await (const item of (state?? [])) {
       if(updateList.includes(item.id)){
        setLoading(true);
        await updateLocation.mutateAsync({
          branch: item.id,
          isActive: item.isActive,
          price: item.price,
        });
       }
    }

    setTimeout(()=>{
      setLoading(false);
    }, 500);
    
    setUpdateList([]);
  } , 300 , [state]);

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
      {
        isLoading && (
          <>
          <Skeleton variant="rectangular" width={"100%"} height={60} sx={{mt: 1}}/>
          <Skeleton variant="rectangular" width={"100%"} height={60} sx={{mt: 1}}/>
          <Skeleton variant="rectangular" width={"100%"} height={60} sx={{mt: 1}}/>
          </>
        )
      }
      {!isLoading && state?.map((location) => (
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
                  disabled={loading}
                  id={'location_switch_'+location.id}
                  checked={location.isActive}
                  onChange={handleUpdate}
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
              alignItems: 'center'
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
                color: location.isActive ? '#101010' : '#808080',
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              {location.currencyType} <TextField 
                                        disabled={loading}
                                        size='small' 
                                        onChange={handleUpdate} 
                                        sx={{
                                          width: "100px" ,
                                           padding: 0,
                                          '& .MuiInputBase-root': {
                                              border: 'none!important',
                                            },
                                          '& .MuiInputBase-root:hover': {
                                              border: 'none!important',
                                            },
                                          '& .MuiInputBase-root:focus': {
                                              border: 'none!important',
                                            },
                                          }} 
                                        id={'location_input_'+location.id} 
                                        variant="standard"
                                        value={location.price} />
            </Body2>
          </Grid>
        </Grid>
      ))}
    </Grid>
  );
};
