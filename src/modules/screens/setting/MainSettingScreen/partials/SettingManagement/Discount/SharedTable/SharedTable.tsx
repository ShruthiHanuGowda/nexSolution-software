import React, { useState } from 'react';
import { useMediaQuery, useTheme } from '@mui/material';
import { Box, Pagination } from '@flyksoft/design';
import { AddBottomButton } from '@flyksoft/modules/Components';
import { TableOverview } from './TableOverView';
import { IDropMenueItem, ITableHeader, ITableOverviewProps } from './SharedTable.type';

interface ISharedTableProps extends ITableOverviewProps {}


export const SharedTable: React.FC<ISharedTableProps> = (props) => {
  const theme = useTheme();
  const isMatch = useMediaQuery(theme.breakpoints.down('lg'));
  const [campaignInfoOpen, setCampaignInfoOpen] = useState<boolean>(false);

  return (
    <>
      <Box>
        <Box sx={{ flex: 1 }} pb={40}>
          <TableOverview
            DropMenueItems={props.DropMenueItems}
            rows={props.rows}
          />
        </Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            pt: 4,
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
            count={4}
            defaultPage={0}
            shape='rounded'
          />
          <Box></Box>
          <AddBottomButton onclick={() => setCampaignInfoOpen(true)} />
        </Box>
      </Box>
    </>
  );
};
