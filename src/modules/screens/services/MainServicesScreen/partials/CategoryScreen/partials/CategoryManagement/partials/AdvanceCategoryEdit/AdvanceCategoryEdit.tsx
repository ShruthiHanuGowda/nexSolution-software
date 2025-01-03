import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  Box,
  FormControlLabel,
  Grid,
  Switch,
} from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { useTheme } from '@flyksoft/design/hooks/importer';
import { useGetCategoryDetailsQuery, useUpdateCategoryOnlineBooking } from 'apis/Category/categoryApi';
import { useAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { localLoadingAtom } from 'store/jotai/globalAtom';

const AdvanceCategoryEdit = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [onlyOnlineBooking, setOnlyOnlineBooking] = useState<boolean>(false);
  const { id } = useParams();
  const [loading ,setLoading] = useAtom(localLoadingAtom);

  const { isLoading, data: categoryDetail} = useGetCategoryDetailsQuery(id as string);
  
  useEffect(()=>{
    setOnlyOnlineBooking(categoryDetail?.enableOnlineBooking ?? false);
  } , [isLoading]);

  const updateOnlineBooking = useUpdateCategoryOnlineBooking();


  const handleSave = async()=>{
    if(id){
      setLoading(true);
      await updateOnlineBooking.mutateAsync({
        id,
        toggleTo: onlyOnlineBooking
      });
      setLoading(false);
    }
  };

  useEffect
  return (
    <>
      <Grid
        container
        p={2}
        lg={8}
        sx={{
          borderRadius: (theme: any) => theme.spacing(2.5),
          border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          backgroundColor: (theme: any) => theme.palette.background.paper,
          width: '600px',
          [theme.breakpoints.down('sm')]: {
            width: 'auto',
          },
        }}
        direction='column'
      >
        <Grid container direction='column'>
          <Grid item mt={2}>
            <Body2 fontWeight={600} fontSize={20}>
              Advance
            </Body2>
          </Grid>
          <Grid item mb={2} mt={4}>
            <FormControlLabel
              control={
                <Switch
                  checked={onlyOnlineBooking}
                  onChange={() => setOnlyOnlineBooking(!onlyOnlineBooking)}
                  name='Only show in online booking with direct link'
                />
              }
              label='Only show in online booking with direct link'
            />
          </Grid>
        </Grid>
        <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
          <Button variant='outlined' onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button
            size='small'
       
            sx={{ 
              borderRadius: '10px !important',
               px: 4,
               '.MuiLoadingButton-loadingIndicator': {
                  color: '#fff',
              },
            }}
            variant='contained'
            onClick={handleSave}
            loading={loading}
          >
            Save
          </Button>
        </Box>
      </Grid>
    </>
  );
};

export default AdvanceCategoryEdit;