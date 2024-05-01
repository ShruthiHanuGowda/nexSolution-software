import { FunctionComponent, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { TableCell, TableRow } from '@mui/material';
import { useDeleteExpense } from 'apis/settings/expenseApis';
import { TExpensesInList } from 'types/expens';

import { DeleteSvg, EditSvg } from '@flyksoft/icons/svg';
import { DropMenue } from '@flyksoft/modules/Components';
import { ROUTES } from '@flyksoft/routes/router';

interface Props {
  expense: TExpensesInList;
  openDrawer: () => void;
}

const ExpenseItem: FunctionComponent<Props> = ({ expense, openDrawer }) => {
  const navigate = useNavigate();
  const { deleteExpense } = useDeleteExpense();
  const DropMenuItems = useMemo(
    () => [
      {
        lable: 'Edit',
        icon: <EditSvg />,
        onClick: () =>
          navigate(
            `${ROUTES.SETTING_EDIT_EXPENSES.main.href}?id=${expense.id}`
          ),
      },
      {
        lable: 'Delete',
        icon: <DeleteSvg />,
        onClick: () => deleteExpense(expense.id),
      },
    ],
    []
  );
  return (
    <TableRow
      onClick={() => openDrawer()}
      sx={{
        cursor: 'pointer',
        '& td': {
          fontWeight: '600',
        },
      }}
    >
      <TableCell>{expense.date}&nbsp;</TableCell>
      <TableCell>{expense.name}&nbsp;</TableCell>
      <TableCell>{expense.type}&nbsp;</TableCell>
      <TableCell>{expense.paymentMethod}&nbsp;</TableCell>
      <TableCell>{expense.amount}&nbsp;</TableCell>
      <TableCell>{expense.vat.toFixed(2)}</TableCell>
      <TableCell>
        {expense.total} {expense.currencyType}
      </TableCell>
      <TableCell onClick={(event) => event.stopPropagation()}>
        <DropMenue items={DropMenuItems} />
      </TableCell>
    </TableRow>
  );
};

export default ExpenseItem;
