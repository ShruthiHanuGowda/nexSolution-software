import { useParams } from 'react-router-dom';
import { Skeleton } from '@mui/material';
import { useGetResourceService } from 'apis/settings/Resources/Resources';

import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@flyksoft/design/hooks/importer';
const ServiceInfoList = [
  {
    title: 'Haircuts',
    description: 'Long Cut',
  },
  {
    title: 'Styling',
    description: 'Blowout',
  },
  {
    title: 'Color',
    description: 'Full Color',
  },
];

export const ResourceServices = () => {
  const theme = useTheme();
  const { id } = useParams();
  const { resourceServices, isLoading, isSuccess } = useGetResourceService(id);
  console.log('resourceServices: ', resourceServices);

  return (
    <Grid container lg={8}>
      <Grid
        container
        p={2}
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
          <Grid
            item
            mt={2}
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Body2 fontWeight={600} fontSize={20}>
              Assigned to the following services
            </Body2>
          </Grid>
          {isLoading ? (
            <Skeleton />
          ) : (
            <Grid item mb={2} mt={4}>
              {resourceServices?.results.map((srv) => {
                return (
                  <Box mb={4}>
                    <Body1
                      sx={{ color: '#808080' }}
                      fontWeight={600}
                      fontSize={16}
                      mb={1}
                    >
                      {srv.name}
                    </Body1>
                    {srv.services.map((service) => (
                      <Body2 fontSize={15} fontWeight={500}>
                        {service}
                      </Body2>
                    ))}
                  </Box>
                );
              })}
            </Grid>
          )}
        </Grid>
      </Grid>
    </Grid>
  );
};
