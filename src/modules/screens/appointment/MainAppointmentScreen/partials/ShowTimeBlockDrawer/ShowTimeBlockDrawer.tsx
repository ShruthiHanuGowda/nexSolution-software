import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
import React from 'react';

import {
  Body1,
  Body2,
  Box,
  ButtonBase,
  Divider,
  H5,
  Modal,
  Subtitle3,
} from '@flyksoft/design/components';
import { ClockSvg, CloseSvg, EditSvg, MoreDotsSvg } from '@flyksoft/icons/svg';
import { UserSvg } from '@flyksoft/icons/svg/common/UserSvg';

import { useAtom } from 'jotai';
import { RepeatingTimeBlockModal } from '..';
import { appointmentPreviewsAtom } from '../../MainAppointmentScreen';
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const ShowTimeBlockDrawer = (props: any) => {
  const [open, setOpen] = React.useState(false);
  const handleOpenArchiveModal = () => setOpen(true);
  const handleCloseShowTimeBlockModal = () => setOpen(false);
  const [appointmentPreview, setAppointmentPreview] = useAtom(appointmentPreviewsAtom);
  return (
    <Box
      sx={{
        borderLeft: (theme) => `1px solid ${theme.palette.grey[400]}`,
        borderBottom: (theme) => `1px solid ${theme.palette.grey[400]}`,
        boxShadow: (theme) => theme.shadows[9],
        backgroundColor: (theme) => theme.palette.background.paper,
        height: 650,
        overflow: 'auto',
        position: 'absolute',
        top: 110,
        right: 22,
        zIndex: 100,
        width: 390,
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '0 25px 25px 0',
      }}
    >
      <Box sx={{ flex: 1 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            p: 3,
          }}
        >
          <Box sx={{ display: 'flex', gap: 2 }}>
            <ButtonBase onClick={props.onClose}>
              <CloseSvg />
            </ButtonBase>
            <H5>Time Block</H5>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <PopupState
              variant='popover'
              // anchorOrigin={{
              //   vertical: 'center',
              //   horizontal: 'left',
              // }}
              // transformOrigin={{
              //   vertical: 'bottom',
              //   horizontal: 'right',
              // }}
              popupId='demo-popup-menu'
            >
              {(popupState) => (
                <>
                  <ButtonBase {...bindTrigger(popupState)}>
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
                    <MenuItem sx={{ gap: 1, py: 1 }} onClick={() => { }}>
                      <Body2>Delete</Body2>
                    </MenuItem>
                    <MenuItem
                      sx={{ gap: 1, py: 1 }}
                      onClick={handleOpenArchiveModal}
                    >
                      <Body2>Make Repeating</Body2>
                    </MenuItem>

                    <Modal open={open} onClose={handleCloseShowTimeBlockModal}>
                      <RepeatingTimeBlockModal />
                    </Modal>
                  </Menu>
                </>
              )}
            </PopupState>
            <ButtonBase>
              <EditSvg />
            </ButtonBase>
          </Box>
        </Box>
        <Divider />
        <Box sx={{ display: 'flex', gap: 1, p: 3, alignItems: 'center' }}>
          <Body2
            sx={{
              color: (theme) => theme.palette.text.secondary,
              fontWeight: 600,
            }}
          >
            Location:
          </Body2>
          <Body1 sx={{ fontWeight: 600 }}>Beautiful Minds Salon</Body1>
        </Box>
        <Divider />

        <Box sx={{ p: 3, display: 'grid', gap: 6 }}>
          <Box sx={{ display: 'grid', gap: 1 }}>
            <Body2
              sx={{
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              Duration
            </Body2>
            <Body1 sx={{ fontWeight: 600 }}>1 hour</Body1>
          </Box>
          <Box sx={{ display: 'grid', gap: 1 }}>
            <Body2
              sx={{
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              Reason
            </Body2>
            <Body1 sx={{ fontWeight: 600 }}>Clean the room</Body1>
          </Box>
        </Box>
        <Divider />

        <Box sx={{ display: 'grid', gap: 3, p: 3 }}>
          <Body2
            sx={{
              color: (theme) => theme.palette.text.secondary,
            }}
          >
            Details
          </Body2>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <ClockSvg />
            <Subtitle3 sx={{ fontWeight: 500 }}>
              Booked on Wed, Dec 6 at 9:28 PM
            </Subtitle3>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <UserSvg />
            <Subtitle3 sx={{ fontWeight: 500 }}>
              Booked on Wed, Dec 6 at 9:28 PM
            </Subtitle3>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
