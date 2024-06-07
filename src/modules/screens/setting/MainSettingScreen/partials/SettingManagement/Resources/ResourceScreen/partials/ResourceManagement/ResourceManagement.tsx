import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import {
  Body2
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  Divider,
  Grid,
} from '@flyksoft/design/components/importer';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';
import { DropMenue } from '@flyksoft/modules/Components';
import { ROUTES } from '@flyksoft/routes/router';
import { Skeleton } from '@mui/material';
import { Box } from '@mui/system';
import { useDeleteResource } from 'apis/settings/Resources/Resources';
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { Link, useParams } from 'react-router-dom';

const SideTabs = [
  { title: 'Details', route: 'Details' },
  { title: 'Schedule', route: 'Schedule' },
  { title: 'Services', route: 'Services' },
];

export const ResourceManagement = (props: any) => {
  let { id } = useParams();

  const location = useLocation();
  const navigate = useNavigate();
  const isActive = (path) => {
    return location.pathname.includes(path);
  };
  const {  deleteResourceHandler , isLoading: deleteIsLoading , isSuccess: deleteIsSuccess} = useDeleteResource();

  useEffect(() => {
    if(deleteIsSuccess){
      navigate(ROUTES.SETTING_RESOURCES_HOME.main.href);
    }
  },[deleteIsSuccess])

  const DropMenueItems = [
    {
      lable: 'Delete',
      icon: <DeleteSvg />,
      onClick: (id: string) => deleteResourceHandler(id),
    },
  ];
  return (
    <Grid container p={5} direction='column'>
      <Grid container justifyContent='space-between'>
        <Box>
          <Body2 mb={2} fontSize={15} fontWeight={500} sx={{ color: '#808080' }}>
            Room22
          </Body2>
          <Body2 fontSize={20} fontWeight={600}>vip1</Body2>
        </Box>
        <DropMenue verticalMenueSvg={false} items={DropMenueItems} info={id}/>
      </Grid>
      <Grid mt={3}>
        <Divider />
      </Grid>
      <Grid container direction='row' mt={4}>
        <Grid lg={2} container direction='column'>
          {SideTabs.map((tab) => (
            <Grid item mb={5}>
              <Link to={tab.route.toLocaleLowerCase()}>
                <Typography
                  fontSize={15}
                  style={{
                    color: isActive(tab.route.toLocaleLowerCase())
                      ? '#101010'
                      : '#808080',
                    fontWeight: isActive(tab.route.toLocaleLowerCase())
                      ? 'bold'
                      : 'normal',
                  }}
                >
                  {tab.title}
                </Typography>
              </Link>
            </Grid>
          ))}
        </Grid>
        { deleteIsLoading ? <Skeleton width={300} height={50}/> : props.outlet}
      </Grid>
    </Grid>
  );
};
