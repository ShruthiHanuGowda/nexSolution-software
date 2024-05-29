import { useState } from 'react';
import { IconButton, Menu, MenuItem, Typography } from '@mui/material';
import {
  useDeleteTimeblock,
  useGetTimeblockDetail,
} from 'apis/TimeBlock/timeBlockApi';
import { formatDate } from 'helpers/date';
import { atom, useAtom, useSetAtom } from 'jotai';

import { Box, Divider, H5 } from '@flyksoft/design/components';
import { ClockSvg, CloseSvg, MoreDotsSvg } from '@flyksoft/icons/svg';
import { PersonSvg } from '@flyksoft/icons/svg/common/PersonSvg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

import { RepeatingTimeBlockDeleteModal } from './RepeatingTimeBlockDeleteModal';
import { RepeatingTimeBlockModal } from './RepeatingTimeblockModal';

export const timeBlockInfoDrawerAtom = atom('');
export const TimeBlockInfoDrawer = () => {
  const [openModal, setOpenModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [timeBlockInfoDrawer, setTimeBlockInfoDrawer] = useAtom(
    timeBlockInfoDrawerAtom
  );
  const setAlert = useSetAtom(alertAtom);

  const [anchorEl, setAnchorEl] = useState(null);

  const { data: timeblockDetails } = useGetTimeblockDetail(timeBlockInfoDrawer);
  const deleteTimeBlock = useDeleteTimeblock(
    timeBlockInfoDrawer,
    timeblockDetails?.repeating?.isActive
  );

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleRemove = () => {
    deleteTimeBlock.mutate('', {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'TimeBlock successfully deleted!',
          severity: 'success',
        });
        setTimeBlockInfoDrawer('');
      },
    });

    setAnchorEl(null);
  };
  return (
    <>
      <RepeatingTimeBlockDeleteModal
        timeBlockId={timeBlockInfoDrawer}
        open={openDeleteModal}
        onClose={() => setOpenDeleteModal(false)}
      />
      <RepeatingTimeBlockModal
        timeBlockId={timeBlockInfoDrawer}
        open={openModal}
        onClose={() => setOpenModal(false)}
      />
      <Box
        sx={{
          borderLeft: (theme) => `1px solid ${theme.palette.grey[400]}`,
          borderBottom: (theme) => `1px solid ${theme.palette.grey[400]}`,
          boxShadow: (theme) => theme.shadows[9],
          backgroundColor: (theme) => theme.palette.background.paper,
          height: 'calc(100vh - 120px)',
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
              p: 3,
              justifyContent: 'space-between',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <CloseSvg
                sx={{ mr: 2, width: '24px', cursor: 'pointer' }}
                onClick={() => {
                  setTimeBlockInfoDrawer('');
                }}
              />
              <H5>Time Block</H5>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <IconButton
                sx={{
                  mr: 2,
                  '&.MuiButtonBase-root': {
                    border: 'unset',
                    boxShadow: 'unset',
                  },
                }}
                onClick={handleClick}
              >
                <MoreDotsSvg />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                keepMounted
                open={Boolean(anchorEl)}
                onClose={handleClose}
              >
                <MenuItem onClick={() => setOpenDeleteModal(true)}>
                  Delete
                </MenuItem>
                <MenuItem onClick={() => setOpenModal(true)}>
                  Make Repeating{' '}
                </MenuItem>
              </Menu>
              {/* <EditSvg /> */}
            </Box>
          </Box>
          <Divider />
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 3 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Typography fontSize={14} fontWeight={500} color='#808080'>
                Duration
              </Typography>
              <Typography fontSize={16} fontWeight={600}>
                {timeblockDetails?.duration}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Typography fontSize={14} fontWeight={500} color='#808080'>
                Reason
              </Typography>
              <Typography fontSize={16} fontWeight={600}>
                {timeblockDetails?.reason}
              </Typography>
            </Box>
          </Box>
          <Divider />
          <Box sx={{ display: 'flex', gap: 2, flexDirection: 'column', p: 3 }}>
            <Typography
              sx={{ fontSize: '14px', fontWeight: '500', color: '#808080' }}
            >
              Details
            </Typography>
            <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
              <ClockSvg sx={{ width: '16px', height: '16px' }} />
              <Typography sx={{ fontSize: '12px', fontWeight: '500' }}>
                Booked on {formatDate(timeblockDetails?.createdAt)}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
              <PersonSvg sx={{ width: '16px', height: '16px' }} />
              <Typography sx={{ fontSize: '12px', fontWeight: '500' }}>
                Booked by
                {timeblockDetails?.addedBy?.firstName}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};
