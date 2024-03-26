import { FunctionComponent, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Menu, MenuItem, styled } from '@mui/material';
import { useGetMembershipDetails } from 'apis/Customer/customerApi';
import { useSetAtom } from 'jotai';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';

import {
  Badge,
  Box,
  ButtonBase,
  Divider,
  Drawer,
  Subtitle2,
  Subtitle3,
  Tab,
  Tabs,
} from '@flyksoft/design';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { CloseSvg, MoreDotsSvg } from '@flyksoft/icons/svg';

import { cancelModalAtom } from '../..';

import DetailTab from './DetailTab';
import HistoryTab from './HistoryTab';
import { AddMembershipDrawerProps } from '.';
interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}
export const AddMembershipDrawer: FunctionComponent<
  AddMembershipDrawerProps
> = (props) => {
  const [value, setValue] = useState(0);
  const { id } = useParams();
  const setCancelModal = useSetAtom(cancelModalAtom);

  const { data: membershipDetails } = useGetMembershipDetails(
    id,
    props?.membershipId,
    BRANCH_ID
  );
  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  function a11yProps(index: number) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`,
    };
  }

  function CustomTabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props;

    return (
      <div
        role='tabpanel'
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
      >
        {value === index && <>{children}</>}
      </div>
    );
  }
  const list = () => (
    <Box
      sx={{
        pl: { lg: 3, xs: 2 },
        pt: { lg: 3, xs: 2 },
        pr: { lg: 3, xs: 2 },
      }}
      role='presentation'
    >
      <Box
        sx={{
          display: 'flex',
          gap: 1,
          pb: { lg: 2, xs: 4 },
        }}
      >
        <ButtonBase onClick={props.onClose}>
          <CloseSvg />
        </ButtonBase>
        <Subtitle2 sx={{ mr: 'auto' }}>Membership Details</Subtitle2>
        <ButtonBase sx={{ mr: 2 }} onClick={(event) => event.stopPropagation()}>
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
                    onClick={() => setCancelModal(true)}
                  >
                    <Subtitle3 fontSize={14}>Cancel Membership</Subtitle3>
                  </MenuItem>
                </Menu>
              </>
            )}
          </PopupState>
        </ButtonBase>
      </Box>
      <Divider />
      <Box sx={{ display: 'grid', gap: 2, pt: { lg: 2, xs: 4 } }}>
        <Subtitle2>{membershipDetails?.membership}</Subtitle2>
        <Box
          sx={{
            display: 'flex',
            // pb: 4,
            gap: 1,
            alignItems: 'center',
          }}
        >
          <Badge
            sx={{
              pl: 1,
              mr: 0.5,
              '& .MuiBadge-badge': {
                width: '10px',
                height: '10px',
                borderRadius: '50%',
              },
            }}
            color={membershipDetails?.status === 'active' ? 'success' : 'error'}
            overlap='circular'
            badgeContent=' '
            variant='dot'
          ></Badge>
          <Subtitle3
            sx={{
              fontWeight: 500,
              color: (theme) => theme.palette.text.secondary,
              fontSize: { lg: 12, xs: 10 },
            }}
          >
            {membershipDetails?.status}
          </Subtitle3>
          <Subtitle3
            sx={{
              fontWeight: 500,
              color: (theme) => theme.palette.text.secondary,
            }}
          >
            |
          </Subtitle3>
          <Subtitle3
            sx={{
              fontWeight: 500,
              color: (theme) => theme.palette.text.secondary,
            }}
          >
            Next Billing on: {membershipDetails?.expires}
          </Subtitle3>
        </Box>
      </Box>
      <Box sx={{ width: '100%', pb: 3 }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs
            sx={{
              width: { lg: '599px', xs: '100%' },
              pt: 3,
              '.MuiTabs-indicator': {
                height: 3,
              },
              '.MuiTabs-flexContainer': {
                borderBottom: 0,
              },
            }}
            value={value}
            onChange={handleChange}
            aria-label='basic tabs example'
          >
            <Tab label='Details' {...a11yProps(0)} />
            <Tab label='History' {...a11yProps(1)} />
          </Tabs>
        </Box>
        <Box>
          <CustomTabPanel value={value} index={0}>
            <DetailTab membershipDetails={membershipDetails} />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <HistoryTab membershipId={props?.membershipId} />
          </CustomTabPanel>
        </Box>
      </Box>
    </Box>
  );
  return (
    <>
      <Box>
        <StyledDrawer
          hideBackdrop
          anchor='right'
          open={props.open}
          onClose={props.onClose}
        >
          {list()}
        </StyledDrawer>
      </Box>
    </>
  );
};

const StyledDrawer = styled(Drawer)({
  '& .MuiDrawer-paperAnchorRight': {
    // width: { lg: '599px', xs: '100%' },
    top: '123px',
    borderRadius: '0px 22px 30px 0px',
    right: '36px',
  },
});
