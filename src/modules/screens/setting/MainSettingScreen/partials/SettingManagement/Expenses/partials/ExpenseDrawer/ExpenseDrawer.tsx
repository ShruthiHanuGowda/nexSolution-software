import { FunctionComponent } from 'react';
import { useGetExpenseItem } from 'apis/settings/expenseApis';

import { Drawer } from '@flyksoft/design';

import DrawerExpanseItem from './partials/DrawerExpanseItem';
import DrawerExpanseSkeleton from './partials/DrawerExpanseSkeleton';

interface Props {
  expenseID?: string;
  onClose: () => void;
}

export const ExpenseDrawer: FunctionComponent<Props> = ({
  expenseID,
  onClose,
}) => {
  const { expense, isLoading } = useGetExpenseItem(expenseID);

  return (
    <>
      <div>
        <Drawer
          sx={{
            '.MuiPaper-root': {
              width: { lg: '360px', xs: '100%' },
            },
          }}
          anchor='right'
          open={!!expenseID}
          onClose={onClose}
        >
          {isLoading && <DrawerExpanseSkeleton />}
          {expense && <DrawerExpanseItem expense={expense} onClose={onClose} />}
        </Drawer>
      </div>
    </>
  );
};
