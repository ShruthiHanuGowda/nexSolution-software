import { useState } from 'react';

import { Box, Button, List, Rating } from '@flyksoft/design';

import { BestEmployeeMoreDetailsDrawer } from '../DashboardBestEmployeesTable/partials';

import { BestEmployeesTabelListItem } from './partials';

export const DshboardBestEmployeesTabelMobile = () => {
  const [openEmployeeMoreDetailsDrawer, setOpenEmployeeMoreDetailsDrawer] =
    useState<boolean>(false);
  return (
    <Box
      sx={{
        borderRadius: (theme) => theme.spacing(1.3),
        boxShadow: (theme) => theme.shadows[11],
        backgroundColor: (theme) => theme.palette.grey[100],
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        p: 2,
        pt: 0,
      }}
    >
      <List
        sx={{
          '& > :last-child': {
            borderBottom: 'none',
            pb: 0,
          },
        }}
      >
        <BestEmployeesTabelListItem title='Service User' value='Tini-Mose' />
        <BestEmployeesTabelListItem title='Hired Date' value='11 Nov 2023' />
        <BestEmployeesTabelListItem title='Hours of Work' value='10 h 5 min' />
        <BestEmployeesTabelListItem title='Services Done' value='8' />
        <BestEmployeesTabelListItem
          title='Rate'
          value={
            <Rating
              name='simple-controlled'
              value={3}
              precision={0.5}
              readOnly
            />
          }
        />
      </List>
      <Button
        onClick={() => setOpenEmployeeMoreDetailsDrawer(true)}
        sx={{
          color: (theme) => theme.palette.secondary.main,
          fontSize: (theme) => theme.typography.caption.fontSize,
          py: 0,
        }}
        variant='text'
        fullWidth
      >
        More Details
      </Button>
      <BestEmployeeMoreDetailsDrawer
        open={openEmployeeMoreDetailsDrawer}
        onClose={() => setOpenEmployeeMoreDetailsDrawer(false)}
      />
    </Box>
  );
};
