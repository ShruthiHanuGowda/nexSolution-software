import { Body1, Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  Grid
} from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { useTheme } from '@flyksoft/design/hooks/importer';
import { EditSvg } from '@flyksoft/icons/svg';
import { ROUTES } from '@flyksoft/routes/router';
import { Skeleton } from '@mui/material';
import { useGetResourceGroupDetails } from 'apis/settings/Resources/Resources';
import { useNavigate, useParams } from 'react-router-dom';

const ResourceGroupDetails = () => {
  const theme = useTheme();
  let { id } = useParams();
  const navigate = useNavigate();
  const { data: resourceDetail, isLoading, isSuccess } = useGetResourceGroupDetails(id);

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
          <Grid item mt={2} sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <Body2 fontWeight={600} fontSize={20}>
              Details
            </Body2>
            <Button
              sx={{
                borderRadius: (theme) => theme.spacing(1.5),
                backgroundColor: (theme: any) => theme.palette.background.paper,
                border: (theme: any) =>
                  `1px solid ${theme.palette.grey[400]} !important`,
                color: 'black !important',
                p: 1,
                py: 1,
                pl: 2,
                pr: 2,
                fontSize: '16px !important',
              }}
              variant='outlined'
              size='small'
              disabled={isLoading}
              startIcon={<EditSvg />}
              onClick={() => navigate(ROUTES.SETTING_RESOURCES_EDIT_GROUP_HREF.main.href + "/" + id)}
            >
              Edit
            </Button>
          </Grid>
          <Grid item mb={2} mt={4}>
            <Body1 mb={1} sx={{ color: '#808080' }} fontWeight={600} fontSize={16}>
              Group Name
            </Body1>
            {isLoading ? <Skeleton /> :
              <Body2 fontSize={15} fontWeight={500}>
                {resourceDetail?.name}
              </Body2>}
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
export default ResourceGroupDetails;
