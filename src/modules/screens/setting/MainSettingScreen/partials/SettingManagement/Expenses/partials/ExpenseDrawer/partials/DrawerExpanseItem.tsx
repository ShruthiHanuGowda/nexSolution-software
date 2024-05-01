import { FunctionComponent } from 'react';
import { Link } from 'react-router-dom';
import { TExpense } from 'types/expens';

import { Body2, Box, ButtonBase, Subtitle2 } from '@flyksoft/design';
import { Grid } from '@flyksoft/design/components/importer';
import { CloseSvg } from '@flyksoft/icons/svg';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import { ROUTES } from '@flyksoft/routes/router';

interface Props {
  expense: TExpense;
  onClose: () => void;
}

const DrawerExpanseItem: FunctionComponent<Props> = ({ expense, onClose }) => {
  return (
    <Box
      sx={{
        pl: { lg: 3, xs: 2 },
        pt: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
      }}
      role='presentation'
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}
      >
        <Box sx={{ display: 'flex' }}>
          <ButtonBase onClick={onClose}>
            <CloseSvg />
          </ButtonBase>
          <Subtitle2 ml={2}>View</Subtitle2>
        </Box>
        <Link to={`${ROUTES.SETTING_ADD_EXPENSES.main.href}?id=${expense.id}`}>
          <Box>
            <EditSvg />
          </Box>
        </Link>
      </Box>
      <Grid container direction='column'>
        <Grid item mt={2}>
          <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
            Date
          </Body2>
          <Body2 fontSize={15} fontWeight={500} mt={2}>
            {expense.date}
          </Body2>
        </Grid>
        <Grid item mt={2}>
          <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
            Name
          </Body2>
          <Body2 fontSize={15} fontWeight={500} mt={2}>
            {expense.name}
          </Body2>
        </Grid>
        <Grid item mt={2}>
          <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
            Expenses type
          </Body2>
          <Body2 fontSize={15} fontWeight={500} mt={2}>
            {expense.type}
          </Body2>
        </Grid>
        <Grid item mt={2}>
          <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
            Employee
          </Body2>
          <Body2 fontSize={15} fontWeight={500} mt={2}>
            {expense.employee.name}
          </Body2>
        </Grid>
        <Grid item mt={2}>
          <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
            Payment method
          </Body2>
          <Body2 fontSize={15} fontWeight={500} mt={2}>
            {expense.paymentMethod}
          </Body2>
        </Grid>
        <Grid item mt={2}>
          <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
            Amount
          </Body2>
          <Body2 fontSize={15} fontWeight={500} mt={2}>
            {expense.amount} {expense.currencyType}
          </Body2>
        </Grid>
        <Grid item mt={2}>
          <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
            Vat
          </Body2>
          <Body2 fontSize={15} fontWeight={500} mt={2}>
            {expense.vat.amount} {expense.currencyType}
          </Body2>
        </Grid>{' '}
        <Grid item mt={2}>
          <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
            Total
          </Body2>
          <Body2 fontSize={15} fontWeight={500} mt={2}>
            {expense.total} {expense.currencyType}
          </Body2>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DrawerExpanseItem;
