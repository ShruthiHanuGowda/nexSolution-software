import { useState } from 'react';
import { Drawer } from '@flyksoft/design/components/importer';
import { CloseSvg } from '@flyksoft/icons/svg/common/CloseSvg';
import { Grid } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { Avatar, ButtonBase, Divider, Hidden, Modal } from '@mui/material';
import { DeleteSvg, EditSvg } from '@flyksoft/icons/svg/common';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { MoreDotsSvg } from '@flyksoft/icons/svg/common/MoreDotsSvg';
import {
  Body1,
  Body2,
  Box,
  Caption,
  Subtitle1,
  Subtitle2,
  Subtitle3,
} from '@flyksoft/design';
export const TimeLineDrawer = (props: any) => {
  const list = () => (
    <Box sx={{ width: { lg: '500px', xs: '100%' } }} role='presentation'>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          p: { lg: 4, xs: 3 },
          pb: {
            lg: 8,
            xs: 3,
          },
          width: '100%',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 3,
          }}
        >
          <Box sx={{display : "flex"}}>
            <ButtonBase onClick={props.onClose}>
              <CloseSvg />
            </ButtonBase>
            <Subtitle2 ml={2} fontSize={20}>View Note</Subtitle2>
          </Box>
          <Box>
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
                        onClick={() => navigate(ROUTES.PRODUCT_EDIT.main.href)}
                      >
                        <EditSvg />
                        <Subtitle3>Edit</Subtitle3>
                      </MenuItem>
                      <MenuItem
                        sx={{ gap: 1, py: 1 }}
                        onClick={() => {
                          setDeleteModal(true);
                        }}
                      >
                        <DeleteSvg />
                        <Subtitle3>Delete</Subtitle3>
                      </MenuItem>
                    </Menu>
                  </>
                )}
              </PopupState>
            </ButtonBase>
          </Box>
        </Box>
        <Grid container direction='column' mt={4}>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: '#808080',
                fontWeight: 600,
              }}
              mb={1}
            >
              Note
            </Body2>
            <InputText
              placeholder='This is a lorem ipsum text.'
              multiline
              rows={4}
            />
          </Grid>
          <Grid item mb={2} mt={2}>
            <Body1
              mb={1}
              fontSize={13}
              fontWeight={600}
              sx={{ color: '#808080' }}
            >
              Created Date
            </Body1>
            <Body2 fontSize={13} fontWeight={500}>
              2/10/2024
            </Body2>
          </Grid>
          <Grid item mb={2}>
            <Body1
              mb={1}
              fontSize={13}
              fontWeight={600}
              sx={{ color: '#808080' }}
            >
              Employee
            </Body1>
            <Body2 fontSize={13} fontWeight={500}>
              Saniya-V
            </Body2>
          </Grid>
          <Grid item mb={2}>
            <Body1
              mb={1}
              fontSize={13}
              fontWeight={600}
              sx={{ color: '#808080' }}
            >
              Duration(minutes)
            </Body1>
            <Body2 fontSize={13} fontWeight={500}>
              50 min
            </Body2>
          </Grid>
          <Grid item mb={2}>
            <Body1
              mb={1}
              fontSize={13}
              fontWeight={600}
              sx={{ color: '#808080' }}
            >
              Category
            </Body1>
            <Body2 fontSize={13} fontWeight={500}>
              Allergy
            </Body2>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
  return (
    <>
      <div>
        <Drawer anchor='right' open={props.open} onClose={props.onClose}>
          {list()}
        </Drawer>
      </div>
    </>
  );
};
