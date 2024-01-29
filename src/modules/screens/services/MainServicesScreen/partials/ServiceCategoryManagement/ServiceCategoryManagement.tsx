import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { MenuMeatballs } from '@flyksoft/icons/svg/common/MenuMeatballs';
import { useTheme } from '@mui/system';
import { useParams } from 'react-router-dom';
import { Divider } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import { Link } from 'react-router-dom';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';

export const ServiceCategoryManagement = (props: any) => {
  const theme = useTheme();
  let { name } = useParams();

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
              <Typography sx={{ color: 'black !important' }}>
                Details
              </Typography>
            </Link>
          </Grid>
          <Grid item mb={5}>
            <Link to={`employee`}>
              <Typography sx={{ color: 'black !important' }}>
                Employee
              </Typography>
            </Link>
          </Grid>
          <Grid item mb={5}>
            <Link to={`resources`}>
              <Typography sx={{ color: 'black !important' }}>
                Resources
              </Typography>
            </Link>
          </Grid>
          <Grid item mb={5}>
            <Link to={`customization`}>
              <Typography sx={{ color: 'black !important' }}>
                Customizations
              </Typography>
            </Link>
          </Grid>
          <Grid item mb={5}>
            <Link to={`onlinebooking`}>
              <Typography sx={{ color: 'black !important' }}>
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
