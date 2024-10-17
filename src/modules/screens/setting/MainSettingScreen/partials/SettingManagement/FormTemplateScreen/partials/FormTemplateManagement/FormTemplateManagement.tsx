import { AppContext } from '@flyksoft/app/App';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import {
  Body1,
  Body2,
  Subtitle3,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  ButtonBase,
  Divider,
  Grid,
  MenuItem,
} from '@flyksoft/design/components/importer';
import { BASE_URL } from '@flyksoft/helpers/constants';
import { DeleteSvg, ExportSvg, ImportSvg } from '@flyksoft/icons/svg/common';
import { MoreDotsSvg } from '@flyksoft/icons/svg/common copy/MoreDotsSvg';
import { ROUTES } from '@flyksoft/routes/index';
import Menu from '@mui/material/Menu';
import axios from 'axios';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
import { useContext } from 'react';
import { useLocation } from 'react-router';
import { Link, useNavigate } from 'react-router-dom';

const SideTabs = [
  { title: 'Detail', route: 'Detail' },
  { title: 'Form Fields', route: 'form-fields' },
  { title: 'Preview', route: 'preview' },
  { title: 'Advanced', route: 'advance' },
];
const MenuItems = [
  {
    svg: (
      <ImportSvg
        style={{
          width: '15px',
          height: '15px',
          marginRight: '15px',
        }}
      />
    ),
    subtitle: 'import',
  },
  {
    svg: (
      <ExportSvg
        style={{
          width: '15px',
          height: '15px',
          marginRight: '15px',
        }}
      />
    ),
    subtitle: 'export',
  },
  {
    svg: (
      <DeleteSvg
        style={{
          width: '15px',
          height: '15px',
          marginRight: '15px',
        }}
      />
    ),
    subtitle: 'delete',
  },
];

export const FormTemplateManagement = (props: any) => {

  // Fetch name and description from location state if available
  const location = useLocation();
  const locationState = location.state || {};
  const navigate = useNavigate();
  const { detail, formDetails, displayformDetails, setFormVisible, formListId, displayFormList, setDisplayFormList }: any = useContext(AppContext)
  const isActive = (path) => {
    return location.pathname.includes(path);
  };

  console.log("sssssssssssssssssssssssssss", detail.name)

  const handleMenuItemClick = async () => {
    try {
      const res = await axios.delete(`${BASE_URL}/form/${formListId}`);
      console.log("details delete", res.data)
      // setDisplayformDetails(res.data)
      const updatedFormList = displayFormList.filter((form) => form._id !== formListId);
      console.log("updatedFormList", updatedFormList)
      setDisplayFormList(updatedFormList);
    } catch (error) {
      console.error('Error posting data:', error);
    }
    setFormVisible(false);
    navigate(ROUTES.SETTING_FORM_TEMPLATE.main.href);
  }

  return (
    <Grid container p={5} direction='column'>
      <Grid container justifyContent='space-between'>
        <Body2 fontSize={24} fontWeight={600}>
          {formDetails.name}
          {/* {resultData} */}
        </Body2>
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
                  // anchorReference='anchorPosition'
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
                  {MenuItems.map((menuitem) => (
                    <MenuItem
                      sx={{ gap: 1, py: 1 }}
                      onClick={() => handleMenuItemClick()}
                    // onClick={console.log('menue')}
                    >
                      {menuitem.svg}
                      <Subtitle3 fontSize={14}>{menuitem.subtitle}</Subtitle3>
                    </MenuItem>
                  ))}
                </Menu>
              </>
            )}
          </PopupState>
        </ButtonBase>
      </Grid>
      <Grid mt={1} sx={{ display: 'flex', flexDirection: 'row' }}>
        <Body1 sx={{ color: '#808080' }} fontSize={16} fontWeight={500}>
          Disable
        </Body1>
        <Body1 sx={{ color: '#5546A0' }} ml={2} fontSize={16} fontWeight={500}>
          Enable
        </Body1>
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
