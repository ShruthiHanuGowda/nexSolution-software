import { useParams } from 'react-router-dom';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { useGetMembershipHistory } from 'apis/Customer/customerApi';

import { Body1 } from '@flyksoft/design/components';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';

const HistoryTab = ({ membershipId }) => {
  const { id } = useParams();
  const { data: membershipHistory, isLoading } = useGetMembershipHistory(
    id,
    membershipId,
    BRANCH_ID
  );

  if (isLoading) {
    return <Loading />;
  }

  if (membershipHistory?.results?.length === 0) {
    return (
      <Body1
        sx={{
          color: (theme) => theme.palette.text.primary,
          fontSize: '16px',
          fontWeight: 500,
          py: 3,
        }}
      >
        No usage history yet.
      </Body1>
    );
  }
  return (
    <TableContainer
      component={Paper}
      sx={{
        border: (theme) => `1px solid ${theme.palette.grey[400]}`,
        mt: 3,
      }}
    >
      <Table>
        <TableHead
          sx={{
            backgroundColor: 'lightgray',
            height: '40px',
            borderRadius: 5,
            '.MuiTableCell-head ': {
              py: '8px',
            },
          }}
        >
          <TableRow>
            <TableCell style={{ borderBottom: 'none' }}>Date</TableCell>
            <TableCell style={{ borderBottom: 'none' }}>Service</TableCell>
            <TableCell style={{ borderBottom: 'none' }}>Quantity</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {membershipHistory?.results?.map((item, index) => (
            <TableRow key={index}>
              <TableCell style={{ borderBottom: 'none' }}>
                {item.date}
              </TableCell>
              <TableCell style={{ borderBottom: 'none' }}>
                {item.service}
              </TableCell>
              <TableCell style={{ borderBottom: 'none' }}>
                {item.quantity}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default HistoryTab;
