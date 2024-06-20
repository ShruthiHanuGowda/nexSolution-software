import { useMediaQuery, useTheme } from '@mui/material';
import React from 'react';
import { useNavigate } from 'react-router';

import { Box, Pagination } from '@flyksoft/design';
import { AddBottomButton } from '@flyksoft/modules/Components';

import { ITableOverviewProps } from './SharedTable.type';
import { TableOverview } from './TableOverview';

interface ISharedTableProps extends ITableOverviewProps {
  addRoute: string;
  lastPage: number;
  handlePageChange: (page: number) => void;
  page: number;
  DropMenueItems: [];
}

export const SharedTable: React.FC<ISharedTableProps> = (props) => {
  const theme = useTheme();
  const isMatch = useMediaQuery(theme.breakpoints.down('lg'));
  const navigate = useNavigate();

  return (
    <>
      <Box>
        <Box sx={{ flex: 1 }}>
          <TableOverview
            DropMenueItems={props.DropMenueItems}
            rows={props?.rows}
          />
        </Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            pt: 4,
            ml: 2,
            '& button': {
              fontWeight: 600,
            },
          }}
          mb={4}
        >
          <Pagination
            sx={{
              '& .MuiPaginationItem-previousNext ': {
                backgroundColor: '#FCFCFC !important',
              },
            }}
            size={!isMatch ? 'large' : 'medium'}
            count={props.lastPage}
            page={props.page}
            defaultPage={1}
            onChange={(_, value) => props.handlePageChange(value)}
            shape='rounded'
          />
          <Box></Box>
          <Box mr={2} sx={{
            position: 'fixed',
            right: '55px',
            bottom: '35px'
          }}>
            <AddBottomButton onclick={() => navigate(props.addRoute)} />
          </Box>
        </Box>
      </Box>
    </>
  );
};
