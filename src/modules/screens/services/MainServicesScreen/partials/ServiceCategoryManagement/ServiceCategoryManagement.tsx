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
          <Grid item mb={5}>
            <Link to={`details`}>
              <Typography
                style={{
                  color: isActive('details') ? '#101010' : '#808080',
                  fontWeight: isActive('details') ? 'bold' : 'normal',
                }}
              >
                Details
              </Typography>
            </Link>
          </Grid>
          <Grid item mb={5}>
            <Link to={`employee`}>
              <Typography
                style={{
                  color: isActive('employee') ? '#101010' : '#808080',
                  fontWeight: isActive('employee') ? 'bold' : 'normal',
                }}
              >
                Employee
              </Typography>
            </Link>
          </Grid>
          <Grid item mb={5}>
            <Link to={`resources`}>
              <Typography
                style={{
                  color: isActive('resources') ? '#101010' : '#808080',
                  fontWeight: isActive('resources') ? 'bold' : 'normal',
                }}
              >
                Resources
              </Typography>
            </Link>
          </Grid>
          <Grid item mb={5}>
            <Link to={`customization`}>
              <Typography
                style={{
                  color: isActive('customization') ? '#101010' : '#808080',
                  fontWeight: isActive('customization') ? 'bold' : 'normal',
                }}
              >
                Customizations
              </Typography>
            </Link>
          </Grid>
          <Grid item mb={5}>
            <Link to={`onlinebooking`}>
              <Typography
                style={{
                  color: isActive('onlinebooking') ? '#101010' : '#808080',
                  fontWeight: isActive('onlinebooking') ? 'bold' : 'normal',
                }}
              >
                Online Booking
              </Typography>
            </Link>
          </Grid>
        </Grid>
        {props.outlet}
      </Grid>
    </Grid>
  );
};
