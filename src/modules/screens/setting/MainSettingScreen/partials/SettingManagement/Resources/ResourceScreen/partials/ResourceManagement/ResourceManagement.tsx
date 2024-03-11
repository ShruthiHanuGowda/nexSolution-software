import {
  Grid,
  Divider,
} from '@flyksoft/design/components/importer';
import {
  Body2,
  Body1,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { useLocation } from 'react-router';
import { Link, useParams } from 'react-router-dom';
import { DropMenue } from '@flyksoft/modules/Components';
const SideTabs = [
  { title: 'Details', route: 'room/Details' },
  { title: 'Advanced', route: 'room/Advanced' },
];

export const ResourceManagement = (props: any) => {
  let { name } = useParams();
  const location = useLocation();
  const isActive = (path) => {
    return location.pathname.includes(path);
  };
  return (
    <Grid container p={5} direction='column'>
      <Grid container justifyContent='space-between'>
        <Body2 fontSize={24} fontWeight={600}>
          Room
        </Body2>
        <DropMenue />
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
