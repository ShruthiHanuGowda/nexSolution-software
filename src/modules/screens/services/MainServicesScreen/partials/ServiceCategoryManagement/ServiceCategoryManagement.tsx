import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { useParams } from 'react-router-dom';
import { Divider } from '@flyksoft/design/components/importer';
import { Link, useLocation } from 'react-router-dom';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { ButtonBase } from '@flyksoft/design/components/importer';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
import { MenuItem } from '@flyksoft/design/components/importer';
import { MoreDotsSvg } from '@flyksoft/icons/svg/common/MoreDotsSvg';
import Menu from '@mui/material/Menu';
import { Subtitle3 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { DeleteSvg, ImportSvg, ExportSvg } from '@flyksoft/icons/svg/common';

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
        <ButtonBase onClick={(event) => event.stopPropagation()}>
          <PopupState variant='popover' popupId='demo-popup-menu'>
            {(popupState) => (
              <>
                <ButtonBase
                  {...bindTrigger(popupState)}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5,
                  }}
                >
                  <MoreDotsSvg color='primary' />
                </ButtonBase>
                <Menu
                  slotProps={{
                    paper: {
                      sx: {
                        border: (theme) =>
                          `1px solid ${theme.palette.grey[400]}`,
                        boxShadow: (theme) => theme.shadows[14],
                        borderRadius: (theme) => theme.spacing(1.2),
                      },
                    },
                  }}
                  {...bindMenu(popupState)}
                >
                  <MenuItem
                    sx={{ gap: 1, py: 1 }}
                    onClick={console.log('menue')}
                  >
                    <ImportSvg />
                    <Subtitle3>import</Subtitle3>
                  </MenuItem>
                  <MenuItem
                    sx={{ gap: 1, py: 1 }}
                    onClick={console.log('pass')}
                  >
                    <ExportSvg />
                    <Subtitle3>export</Subtitle3>
                  </MenuItem>
                  <MenuItem
                    sx={{ gap: 1, py: 1 }}
                    onClick={console.log('pass')}
                  >
                    <DeleteSvg />
                    <Subtitle3>delete</Subtitle3>
                  </MenuItem>
                </Menu>
              </>
            )}
          </PopupState>
        </ButtonBase>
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
