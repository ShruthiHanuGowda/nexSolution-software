import { FunctionComponent } from 'react';
import { Avatar, ButtonBase, Divider } from '@mui/material';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';

import { Body1, Box, Subtitle1, Subtitle3 } from '@flyksoft/design';
import { MoreDotsSvg, PasswordSvg } from '@flyksoft/icons/svg';
import { ArchiveSvg } from '@flyksoft/icons/svg/common/ArchiveSvg';

import { EmployeeHeaderProps } from './EmployeeHeader.type';

export const EmployeeHeader: FunctionComponent<EmployeeHeaderProps> = (
  props
) => {
  return (
    <Box sx={{ pr: 7, pl: 9 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          pb: 4,
          pt: 3,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <Avatar src={props.src} sx={{ width: 128, height: 128 }} />
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Subtitle1>{props.name}</Subtitle1>
            <Body1 sx={{ fontWeight: 600 }}>{props.time}</Body1>
          </Box>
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
