import { useNavigate, useParams } from 'react-router-dom';
import { Skeleton, Typography } from '@mui/material';
import { useGetResourceService } from 'apis/settings/Resources/Resources';

import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@flyksoft/design/hooks/importer';
import { ROUTES } from '@flyksoft/routes/router';
export const ResourceServices = () => {
  const theme = useTheme();
  const { id } = useParams();
  const navigate = useNavigate();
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
            <Box mt={5}>
              <Skeleton />
            </Box>
          ) : (
            <Grid item mb={2} mt={4}>
              {resourceServices?.results?.length ? (
                resourceServices?.results.map((srv) => {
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
                })
              ) : (
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <Typography
                    fontSize={14}
                    fontWeight={500}
                    sx={{ color: '#808080' }}
                  >
                    To assign this resource to services, go to the
                    <span
                      style={{
                        color: '#5546A0',
                        width: 'fit-content',
                        borderBottom: '1px solid #5546A0',
                        marginLeft: '.4rem',
                        cursor: 'pointer',
                      }}
                      onClick={() => navigate(ROUTES.SERVICES_HOME.main.href)}
                    >
                      Service Settings
                    </span>
                  </Typography>
                  <Body2 mt={5} fontSize={14} fontWeight={600}>
                    Not assigned to any services yet.
                  </Body2>
                </Box>
              )}
            </Grid>
          )}
        </Grid>
      </Grid>
    </Grid>
  );
};
