import { ButtonBase } from '@mui/material';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
import { Subtitle3 } from '@flyksoft/design';
import { MoreDotsSvg, PasswordSvg } from '@flyksoft/icons/svg';
import { ArchiveSvg } from '@flyksoft/icons/svg/common/ArchiveSvg';

export const DropMenue = () => {
  return (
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
                    border: (theme) => `1px solid ${theme.palette.grey[400]}`,
                    boxShadow: (theme) => theme.shadows[14],
                    borderRadius: (theme) => theme.spacing(1.2),
                  },
                },
              }}
              {...bindMenu(popupState)}
            >
              <MenuItem sx={{ gap: 1, py: 1 }} onClick={() => console.log('')}>
                <ArchiveSvg />
                <Subtitle3>Archive</Subtitle3>
              </MenuItem>
              <MenuItem
                sx={{ gap: 1, py: 1 }}
                onClick={() => console.log('sd')}
              >
                <PasswordSvg />
                <Subtitle3>Change password</Subtitle3>
              </MenuItem>
            </Menu>
          </>
        )}
      </PopupState>
    </ButtonBase>
  );
};
