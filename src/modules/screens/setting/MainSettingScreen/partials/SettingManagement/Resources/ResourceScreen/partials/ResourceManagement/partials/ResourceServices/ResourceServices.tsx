import { useState } from 'react';
import {
  Grid,
  Box,
} from '@flyksoft/design/components/importer';
import { useTheme } from '@flyksoft/design/hooks/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useNavigate } from 'react-router-dom';
import { Body1 } from '@flyksoft/design/components/dataDisplay/Typography/varients';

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

]

export const ResourceServices = () => {
  const theme = useTheme();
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
          <Grid item mt={2} sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <Body2 fontWeight={600} fontSize={20}>
              Assigned to the following services
            </Body2>
          </Grid>
          <Grid item mb={2} mt={4}>
            {
              ServiceInfoList.map((info) => {
                return (
                  <Box mb={2}>
                    <Body1 sx={{ color: '#808080' }} fontWeight={600} fontSize={16}>
                      {info.title}
                    </Body1>
                    <Body2 fontSize={15} fontWeight={500}>
                      {info.description}
                    </Body2>
                  </Box>)
              })
            }
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
};
