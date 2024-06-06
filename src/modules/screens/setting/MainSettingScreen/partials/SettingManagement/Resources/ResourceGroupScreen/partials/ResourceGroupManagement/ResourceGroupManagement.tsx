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
import { useDeleteResourceGroup, useGetResourceGroupDetails } from 'apis/settings/Resources/Resources';
import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { Link, useNavigate, useParams } from 'react-router-dom';

const SideTabs = [
  { title: 'Details', route: 'Details' },
  { title: 'Advanced', route: 'Advanced' },
];

export const ResourceGroupManagement = (props: any) => {
  let { id } = useParams();
  const {
    data: resourceDetail,
    isLoading,
    isSuccess
  } = useGetResourceGroupDetails(id);

  const {
    deleteResourceGroupHandler,
    isLoading: deleteIsLoading,
    isSuccess: deleteIsSuccess
  } = useDeleteResourceGroup()
  const location = useLocation();
  const isActive = (path: string) => {
    return location.pathname.includes(path);
  };
  const navigate = useNavigate();

  const DropMenueItems = [
    {
      lable: 'Delete',
      icon: <DeleteSvg />,
      onClick: (id: string) => deleteResourceGroupHandler(id),
    },
  ];
  useEffect(() => {
    if (deleteIsSuccess) {
      navigate(ROUTES.SETTING_RESOURCES_HOME.main.href)
    }
  }, [deleteIsSuccess])

  return (
    <Grid container p={5} direction='column'>
      <Grid container justifyContent='space-between'>
        {isLoading || deleteIsLoading ? <Skeleton width={100}/> : <Body2 fontSize={20} fontWeight={600}>
          {resourceDetail?.name}
        </Body2>
        }
        {isLoading ? <Skeleton width={50} /> :
          <DropMenue items={DropMenueItems} info={id} verticalMenueSvg={false} />
        }
      </Grid>
      <Grid mt={3}>
        <Divider />
      </Grid>
      <Grid container direction='row' mt={4}>
        <Grid lg={2} container direction='column'>
          {SideTabs.map((tab) => (
            <Grid item mb={5}>
              <Link to={`${ROUTES.SETTING_RESOURCES_SCREEN_GROUP.main.href}/${id}/${tab.route.toLocaleLowerCase()}`}>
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
        {deleteIsLoading ? <Skeleton /> :
          props.outlet}
      </Grid>
    </Grid>
  );
};
