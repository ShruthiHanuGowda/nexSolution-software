import React, { FunctionComponent, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router';
import { Avatar, ButtonBase, Divider, Hidden, Link, Modal } from '@mui/material';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import useMediaQuery from '@mui/material/useMediaQuery';
import { employeesApi, useUpdateEmployeeProfileImageMutation } from 'apis/Employee/EmployeeApi';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';

import {
  Body1,
  Body2,
  Box,
  Caption,
  Subtitle1,
  Subtitle3,
} from '@flyksoft/design';
import { EditSvg, MoreDotsSvg, PasswordSvg } from '@flyksoft/icons/svg';
import { ArchiveSvg } from '@flyksoft/icons/svg/common/ArchiveSvg';

import { EmployeeHeaderProps } from './EmployeeHeader.type';
import { EmployeeArchiveModal, EmployeeChangePassModal } from './partials';
import { useAtom } from 'jotai';
import { globalErrorAtom, globalLoadingAtom, globalSuccessAtom } from 'store/jotai/globalAtom';
import { CircularProgress } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useQueryClient } from 'react-query';


export const EmployeeHeader: FunctionComponent<EmployeeHeaderProps> = (
  props
) => {
  const matches = useMediaQuery('(max-width:450px)');
  const [changePasswordOpen, setChangePasswordOpen] = React.useState(false);
  const [archiveEmployeeOpen, setArchiveEmployeeOpen] = React.useState(false);
  const handleOpenArchiveModal = () => setArchiveEmployeeOpen(true);
  const handleCloseArchiveModal = () => setArchiveEmployeeOpen(false);
  const { t } = useTranslation();
  const handleOpenChangePassModal = () => setChangePasswordOpen(true);
  const handleCloseChangePassModal = () => setChangePasswordOpen(false);
  // const [imageFile, setImageFile] = React.useState(null);
  const inputRef = useRef<any>(null);
  const { id } = useParams();
  const [updateEmployeeProfileImageMutation] =
    useUpdateEmployeeProfileImageMutation();
  const [isLoading, setLoading] = useAtom(globalLoadingAtom);
  const [, setErrorMessage] = useAtom(globalErrorAtom);
  const [, setSuccessMessage] = useAtom(globalSuccessAtom);
  const queryClient = useQueryClient();

  const updateEmployeeProfileImage = async (file) => {
    const formData = new FormData();
    formData.append('image', file);
    const imageUpdateResult = await updateEmployeeProfileImageMutation({
      id: id!,
      image: file,
    });

    if (imageUpdateResult.error) {
      //@ts-expect-error
      return setErrorMessage(t(imageUpdateResult.error.data.error));
    }

    await queryClient.refetchQueries(['employees']);
    await queryClient.refetchQueries(['employee']);
    setLoading(false);
    setSuccessMessage(t('The employee image has been successfully updated'));

  };
  const imageFileOnChangeHandler = async (e) => {
    const file = e.target.files[0];
    if (!file) {
      return;
      // setImageFile(file);
    }
    setLoading(true);
    await updateEmployeeProfileImage(file);
  };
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
          <Box sx={{ position: 'relative' }}>
            <Box sx={{ width: { lg: 128, xs: 50 }, height: { lg: 128, xs: 50 }, position: 'relative', overflow: 'hidden', borderRadius: '80px' }}>
              <Avatar
                src={props.image}
                sx={{ width: { lg: 128, xs: 50 }, height: { lg: 128, xs: 50 }, filter: isLoading ? 'blur(8px)' : 'blur(0)' }}
              />
              {
                isLoading &&
                <CircularProgress sx={{ position: 'absolute', top: 30, left: 30, color: '#fff' }} size="4rem" />
              }
            </Box>
            <ButtonBase
              sx={{
                border: (theme) => `1px solid ${theme.palette.grey[300]}`,
                backgroundColor: (theme) => theme.palette.grey[100],
                boxShadow: (theme) => theme.shadows[19],
                borderRadius: '50%',
                p: 0.8,
                position: 'absolute',
                bottom: 4,
                right: -4,
                width: { lg: 40, xs: 20 },
                height: { lg: 40, xs: 20 },
              }}
              onClick={() => inputRef?.current?.click()}
            >
              <EditSvg style={{ width: matches ? '15px' : '40px' }} />
            </ButtonBase>
            <input
              type='file'
              ref={inputRef}
              style={{ display: 'none' }}
              accept='image/*'
              onChange={(e) => imageFileOnChangeHandler(e)}
            />
          </Box>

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
        <Link onClick={(event) => event.stopPropagation()}>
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
                    onClick={handleOpenArchiveModal}
                  >
                    <ArchiveSvg />
                    <Subtitle3>{t('Archive')}</Subtitle3>
                  </MenuItem>
                  <MenuItem
                    sx={{ gap: 1, py: 1 }}
                    onClick={handleOpenChangePassModal}
                  >
                    <PasswordSvg />
                    <Subtitle3>{t('Change password')}</Subtitle3>
                  </MenuItem>
                </Menu>
              </>
            )}
          </PopupState>

          <Modal open={archiveEmployeeOpen} onClose={handleCloseArchiveModal}>
            <Box>

              <EmployeeArchiveModal
                employeeId={props.employeeId}
                onclose={handleCloseArchiveModal}
                archive={true}
              />
            </Box>
          </Modal>

          <Modal open={changePasswordOpen} onClose={handleCloseChangePassModal}>
            <Box>

              <EmployeeChangePassModal onClose={handleCloseChangePassModal} />
            </Box>
          </Modal>
        </Link>
      </Box>
      <Divider />
    </Box>
  );
};
