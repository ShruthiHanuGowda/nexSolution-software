import {
  Grid,
  Divider,
} from '@flyksoft/design/components/importer';
import {
  Body2,
  Body1,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { useLocation, useNavigate } from 'react-router';
import { Link, useParams } from 'react-router-dom';
import { DropMenue } from '@flyksoft/modules/Components';
import { ROUTES } from '@flyksoft/routes/router';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';
const SideTabs = [
  { title: 'Details', route: 'room/Details' },
  { title: 'Advanced', route: 'room/Advanced' },
];

export const ResourceGroupManagement = (props: any) => {

  let { name } = useParams();
  const location = useLocation();
  const isActive = (path) => {
    return location.pathname.includes(path);
  };
  const navigate = useNavigate()
  const DropMenueItems = [
    {
      lable: 'Edit',
      icon: <EditSvg />,
      onClick: () => navigate(ROUTES.SETTING_EDIT_EXPENSES.main.href),
    },
    {
      lable: 'Delete',
      icon: <DeleteSvg />,
      onClick: () => console.log('deletion'),
    },
  ];
  return (
    <Grid container p={5} direction='column'>
      <Grid container justifyContent='space-between'>
        <Body2 fontSize={24} fontWeight={600}>
          Room
        </Body2>
        <DropMenue items={DropMenueItems} />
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
        {props.outlet}
      </Grid>
    </Grid>
  );
};
