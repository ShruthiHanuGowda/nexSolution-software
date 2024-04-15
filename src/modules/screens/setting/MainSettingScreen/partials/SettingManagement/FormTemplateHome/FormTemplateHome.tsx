import { Grid } from '@flyksoft/design/components/importer';
import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useNavigate } from 'react-router-dom';
import { FormTemplateSideBar } from '../FormTemplateSideBar/FormTemplateSideBar';

export const FormTemplateHome = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const navigate = useNavigate();
  return (
    <>
      <Grid
        container
        sx={{
          border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
          borderRadius: (theme: any) => theme.spacing(4.5),
          boxShadow: (theme: any) => theme.shadows[11],
          backgroundColor: (theme: any) => theme.palette.grey[100],
          overflow: 'hidden',
          mr: { lg: 3, xs: 2 },
          ml: { lg: 3, xs: 2 },
          width: 'auto',
          justifyContent: {
            xs: 'center',
            lg: 'start',
          },
        }}
      >
        {matches && (
          <Grid item xl={2.5} lg={3} md={3}>
            <FormTemplateSideBar />
          </Grid>
        )}
        <Grid item xl={9.5} lg={8.5} md={9} sm={12} xs={12}>
          <Grid container p={4}>
            <Grid item lg={12}>
              <Body1 fontSize={24} fontWeight={600} sx={{ color: '#101010' }}>
                Manage Your Form Templates
              </Body1>
            </Grid>
            <Grid item lg={12} mt={3}>
              <Body2
                fontSize={16}
                fontWeight={600}
                sx={{ color: '#808080', maxWidth: '500px', lineHeight: '30px' }}
              >
                You can create new form templates or change the details of
                existing form templates.
              </Body2>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
