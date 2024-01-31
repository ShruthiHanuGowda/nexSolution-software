import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { MenuMeatballs } from '@flyksoft/icons/svg/common/MenuMeatballs';
import { useTheme } from '@mui/system';
import { useParams } from 'react-router-dom';
import { Divider } from '@flyksoft/design/components/importer';
import { Link, useLocation } from 'react-router-dom';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';

const SideTabs = [
  'Details',
  'Employee',
  'Resources',
  'Customization',
  'OnlineBooking',
];

export const ServiceCategoryManagement = (props: any) => {
  const theme = useTheme();
  let { name } = useParams();
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname.includes(path);
  };

  return (
    <Grid container p={5} direction='column'>
      <Grid container justifyContent='space-between'>
        <Body2>Skin Care</Body2>
        <MenuMeatballs />
      </Grid>
      <Grid mt={1}>
        <Body1 fontSize={20} fontWeight={600}>
          {name}
        </Body1>
      </Grid>
      <Grid mt={3}>
        <Divider />
      </Grid>
      <Grid container direction='row' mt={4}>
        <Grid lg={4} container direction='column'>
          {
            <Grid container direction='row' mt={4}>
              <Grid lg={4} container direction='column'>
                {SideTabs.map((tab) => (
                  <Grid item mb={5}>
                    <Link to={tab}>
                      <Typography
                        style={{
                          color: isActive(tab) ? '#101010' : '#808080',
                          fontWeight: isActive(tab) ? 'bold' : 'normal',
                        }}
                      >
                        {tab}
                      </Typography>
                    </Link>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          }
        </Grid>
        {props.outlet}
      </Grid>
    </Grid>
  );
};
