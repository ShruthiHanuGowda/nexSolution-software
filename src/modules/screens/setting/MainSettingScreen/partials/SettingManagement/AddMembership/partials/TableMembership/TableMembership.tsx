import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Body2,
  ButtonBase,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
} from '@flyksoft/design';
import { ROUTES } from '@flyksoft/routes/router';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';

export const TableMembership = () => {
  const [AddGroupActivated, setAddGroupActivated] = useState(false);
  const navigate = useNavigate();
  return (
    <TableContainer component={Paper}>
      <Table aria-label='simple table'>
        <TableHead
          sx={{
            '& th': {
              fontSize: '14px',
              fontWeight: 600,
              color: (theme) => theme.palette.text.primary,
            },
            width: '100%',
          }}
        >
          <TableRow>
            <TableCell>Service Group</TableCell>
            <TableCell>&nbsp;</TableCell>
            <TableCell>Discount Price</TableCell>
            <TableCell>Qty</TableCell>
            <TableCell>Group Price</TableCell>
          </TableRow>
        </TableHead>
        <TableBody
          sx={{
            backgroundColor: (theme) => theme.palette.grey[100],
            '& tr': {
              '& td': {
                fontSize: '13px',
              },
            },
            '& th': {
              fontSize: '16px',
              fontWeight: '500',
              color: (theme) => theme.palette.common.black,
            },
            borderRadius: '0',
            '& tr:nth-of-type(odd)': {
              backgroundColor: (theme) => theme.palette.common.white,
            },
          }}
        >
          <TableRow sx={{ cursor: 'pointer' }} key={'idmy2'}>
            {!AddGroupActivated && (
              <TableCell scope='row'>
                <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
                  <AddSquare
                    style={{ cursor: 'pointer' }}
                    onClick={() => setAddGroupActivated(true)}
                  />{' '}
                  <Body2
                    alignItems='center'
                    justifyContent='center'
                    display='flex'
                    sx={{
                      ml: 1,
                      color: (theme: any) => theme.palette.primary.main,
                      cursor: 'pointer',
                    }}
                    onClick={() => setAddGroupActivated(true)}
                  >
                    Add Group
                  </Body2>
                </Box>
              </TableCell>
            )}
            {AddGroupActivated && (
              <TableCell scope='row'>
                <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
                  <AddSquare
                    style={{ cursor: 'pointer' }}
                    onClick={() => setAddGroupActivated(true)}
                  />{' '}
                  <Body2
                    alignItems='center'
                    justifyContent='center'
                    display='flex'
                    sx={{
                      ml: 1,
                      color: (theme: any) => theme.palette.primary.main,
                      cursor: 'pointer',
                    }}
                    onClick={() => setAddGroupActivated(true)}
                  >
                    Add Group
                  </Body2>
                </Box>
              </TableCell>
            )}
            <TableCell>&nbsp;</TableCell>
            <TableCell>&nbsp;</TableCell>
            <TableCell>&nbsp;</TableCell>
            <TableCell>&nbsp;</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
};
