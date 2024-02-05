import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Body1 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useParams } from 'react-router-dom';
import { Divider } from '@flyksoft/design/components/importer';
import { Link } from 'react-router-dom';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { ButtonBase } from '@flyksoft/design/components/importer';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
import { MoreDotsSvg } from '@flyksoft/icons/svg/common copy/MoreDotsSvg';
import Menu from '@mui/material/Menu';
import { MenuItem } from '@flyksoft/design/components/importer';
import { Subtitle3 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { DeleteSvg, ImportSvg, ExportSvg } from '@flyksoft/icons/svg/common';
import { useLocation } from 'react-router';

const SideTabs = ['Details', 'Advanced'];

export const CategoryManagement = (props: any) => {
  let { name } = useParams();
  const location = useLocation();
  const isActive = (path) => {
    console.log('path: ', path);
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
                  anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                  }}
                  transformOrigin={{
                    vertical: 'top',
                    horizontal: 'left',
                  }}
                  anchorReference='anchorPosition'
                  anchorPosition={{ top: 0, left: 0 }} // You may need to adjust these values
                  MenuListProps={{
                    style: {
                      left: 'auto',
                      right: 0,
                    },
                  }}
                  PopoverClasses={{
                    paper: 'left-menu-paper',
                  }}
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
                    <ImportSvg
                      style={{
                        width: '15px',
                        height: '15px',
                        marginRight: '15px',
                      }}
                    />
                    <Subtitle3 fontSize={14}>import</Subtitle3>
                  </MenuItem>
                  <MenuItem
                    sx={{ gap: 1, py: 1 }}
                    onClick={console.log('pass')}
                  >
                    <ExportSvg
                      style={{
                        width: '15px',
                        height: '15px',
                        marginRight: '15px',
                      }}
                    />
                    <Subtitle3 fontSize={14}>export</Subtitle3>
                  </MenuItem>
                  <MenuItem
                    sx={{ gap: 1, py: 1 }}
                    onClick={console.log('pass')}
                  >
                    <DeleteSvg
                      style={{
                        width: '15px',
                        height: '15px',
                        marginRight: '15px',
                      }}
                    />
                    <Subtitle3 fontSize={14}>delete</Subtitle3>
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
          {SideTabs.map((tab) => (
            <Grid item mb={5}>
              <Link to={tab.toLocaleLowerCase()}>
                <Typography
                  style={{
                    color: isActive(tab.toLocaleLowerCase())
                      ? '#101010'
                      : '#808080',
                    fontWeight: isActive(tab.toLocaleLowerCase())
                      ? 'bold'
                      : 'normal',
                  }}
                >
                  {tab}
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
