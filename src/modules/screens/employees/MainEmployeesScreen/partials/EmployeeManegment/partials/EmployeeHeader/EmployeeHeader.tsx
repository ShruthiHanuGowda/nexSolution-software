import { FunctionComponent } from 'react';
import { Avatar, ButtonBase, Divider, Hidden } from '@mui/material';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';

import {
  Body1,
  Body2,
  Box,
  Caption,
  Subtitle1,
  Subtitle3,
} from '@flyksoft/design';
import { MoreDotsSvg, PasswordSvg } from '@flyksoft/icons/svg';
import { ArchiveSvg } from '@flyksoft/icons/svg/common/ArchiveSvg';

import { EmployeeHeaderProps } from './EmployeeHeader.type';

export const EmployeeHeader: FunctionComponent<EmployeeHeaderProps> = (
  props
) => {
  return (
    <Box sx={{ width: '100%', pr: { lg: 7, xs: 2 }, pl: { lg: 9, xs: 2 } }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          pb: 4,
          pt: { lg: 3, xs: 2 },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: { lg: 4, xs: 1 },
          }}
        >
          <Avatar
            src={props.src}
            sx={{ width: { lg: 128, xs: 50 }, height: { lg: 128, xs: 50 } }}
          />
          <Hidden lgDown>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Subtitle1>{props.name}</Subtitle1>
              <Body1 sx={{ fontWeight: 600 }}>{props.time}</Body1>
            </Box>
          </Hidden>
          <Hidden lgUp>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Body2 sx={{ fontWeight: 600 }}>{props.name}</Body2>
              <Caption>{props.time}</Caption>
            </Box>
          </Hidden>
        </Box>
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
                  <MenuItem sx={{ gap: 1, py: 1 }} onClick={popupState.close}>
                    <ArchiveSvg />
                    <Subtitle3>Archive</Subtitle3>
                  </MenuItem>
                  <MenuItem sx={{ gap: 1, py: 1 }} onClick={popupState.close}>
                    <PasswordSvg />
                    <Subtitle3>Change password</Subtitle3>
                  </MenuItem>
                </Menu>
              </>
            )}
          </PopupState>
        </ButtonBase>
      </Box>
      <Divider />
    </Box>
  );
};
