import {
  Button
} from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, FormControlLabel, Grid, Switch } from '@flyksoft/design/components/importer';
import { Skeleton } from '@mui/material';
import { useTheme } from '@mui/system';
import { useEditResourceGroupShowInCalendar, useGetResourceGroupDetails } from 'apis/settings/Resources/Resources';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useParams } from 'react-router-dom';

const ResourceEditAdvancedPage = () => {
  const theme = useTheme();
  const [advancedOpt, setAdvancedOpt] = useState(false);
  let { id } = useParams();
  const navigate = useNavigate();

  const {
    editResourceGroupShowInCalendarHandler,
    isLoading: editIsLoading,
    isSuccess: editIsSuccess
  } = useEditResourceGroupShowInCalendar(id);

  const { data: resourceDetail, isLoading, isSuccess } = useGetResourceGroupDetails(id);

  const handleSaveResourceGroup = () => {
    editResourceGroupShowInCalendarHandler(advancedOpt)
  }

  useEffect(() => {
    setAdvancedOpt(resourceDetail?.showInCalendar)
  }, [resourceDetail?.showInCalendar])

  return (
    <Grid
      container
      p={2}
      lg={8}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '550px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
      }}
      direction='column'
      mt={4}
      ml={4}
      mb={20}
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 m={3} mb={1} ml={2} fontWeight={600} fontSize={20}>
          Advanced
        </Body2>
      </Grid>
      <Grid item m={2} ml={2}>
        {isLoading ? <Skeleton /> : <FormControlLabel
          sx={{
            '& .MuiTypography-root': {
              fontSize: '14px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              disabled={editIsLoading}
              checked={advancedOpt}
              onChange={() => setAdvancedOpt(!advancedOpt)}
              name='Show in calendar view'
            />
          }
          label={'Show in calendar view'}
        />}
        <Body2 mt={2} ml={6} fontSize={14} fontWeight={500} sx={{ color: '#808080' }}>
          Turn off this option if you don’t want resources from this group to
          be visible on the calendar. This can be useful in situations where you
          don’t care about the specific resource that is assigned and only want
          to enforce the capacity limits.
        </Body2>
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, pt: 2 }}>
        <Button variant='outlined' onClick={() => navigate(-1)}>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
          onClick={() => handleSaveResourceGroup()}
          disabled={editIsLoading}
        >
          Save
        </Button>
      </Box>
    </Grid>
  );
};
export default ResourceEditAdvancedPage