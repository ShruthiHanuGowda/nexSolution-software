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
import { Box } from '@mui/system';
import { ROUTES } from '@flyksoft/routes/router';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';
const SideTabs = [
  { title: 'Details', route: 'room/Details' },
  { title: 'Schedule', route: 'room/Schedule' },
  { title: 'Services', route: 'room/Services' },
];

export const ResourceManagement = (props: any) => {
  let { name } = useParams();
  const location = useLocation();
  const isActive = (path) => {
    return location.pathname.includes(path);
  };
  const navigate = useNavigate();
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
        <Box>
          <Body2 fontSize={15} fontWeight={500} sx={{ color: '#808080' }}>
            Room
          </Body2>
          <Body2 fontSize={20} fontWeight={600}>vip1</Body2>
        </Box>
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
