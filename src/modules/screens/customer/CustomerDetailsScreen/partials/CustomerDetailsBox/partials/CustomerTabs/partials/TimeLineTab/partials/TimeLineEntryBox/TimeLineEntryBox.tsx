import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';

import { Body1, Body2, Box, ButtonBase } from '@flyksoft/design/components';
import { MoreDotsSvg, NavigatePicSvg, UploadSvg } from '@flyksoft/icons/svg';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';
import { EditFillSvg } from '@flyksoft/icons/svg/common/EditFillSvg';
export const TimeLineEntryBox = () => {
  return (
    <Box
      sx={{
        mt: { lg: 5, xs: 2 },
        backgroundColor: (theme) => theme.palette.background.paper,
        py: 2,
        px: { lg: 4, xs: 2 },
        display: 'grid',
        gap: { lg: 3, xs: 2 },
        borderRadius: (theme) => theme.spacing(1.3),
        boxShadow: (theme) => theme.shadows[15],
      }}
    >
      <Body2
        sx={{
          color: (theme) => theme.palette.text.secondary,
          fontSize: { lg: 14, xs: 10 },
        }}
      >
        14 November, 2023 . Note
      </Body2>

      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Body1
          sx={{ color: (theme) => theme.palette.text.primary, fontWeight: 600 }}
        >
          test
        </Body1>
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
                <MenuItem sx={{ gap: 1, py: 1 }} onClick={popupState.close}>
                  <EditFillSvg />
                  <Body2>Edit</Body2>
                </MenuItem>
                <MenuItem sx={{ gap: 1, py: 1 }} onClick={popupState.close}>
                  <DeleteSvg />
                  <Body2>Delete</Body2>
                </MenuItem>
                <MenuItem sx={{ gap: 1, py: 1 }} onClick={popupState.close}>
                  <UploadSvg />
                  <Body2>print</Body2>
                </MenuItem>
              </Menu>
            </>
          )}
        </PopupState>
      </Box>

      <Box
        sx={{
          display: 'flex',
          gap: { lg: 5, xs: 1 },
          mb: 2,
        }}
      >
        <Box sx={{ position: 'relative' }}>
          <Box
            sx={{
              overflow: 'hidden',
              width: '115px',
              height: '86px',
              borderRadius: (theme) => theme.spacing(0.5),
              backgroundColor: (theme) => theme.palette.grey[300],
            }}
          >
            <Box
              component='img'
              sx={{
                height: '100%',
                objectFit: 'cover',
              }}
            ></Box>
          </Box>
          <Box
            sx={{
              backgroundColor: (theme) => theme.palette.grey[100],
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              position: 'absolute',
              bottom: '-12px',
              right: '-12px',
              p: 1,
            }}
          >
            <NavigatePicSvg />
          </Box>
        </Box>

        <Box sx={{ position: 'relative' }}>
          <Box
            sx={{
              overflow: 'hidden',
              width: '115px',
              height: '86px',
              borderRadius: (theme) => theme.spacing(0.5),
              backgroundColor: (theme) => theme.palette.grey[300],
            }}
          >
            <Box
              component='img'
              sx={{
                height: '100%',
                objectFit: 'cover',
              }}
            ></Box>
          </Box>
          <Box
            sx={{
              backgroundColor: (theme) => theme.palette.grey[100],
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              position: 'absolute',
              bottom: '-12px',
              right: '-12px',
              p: 1,
            }}
          >
            <NavigatePicSvg />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
