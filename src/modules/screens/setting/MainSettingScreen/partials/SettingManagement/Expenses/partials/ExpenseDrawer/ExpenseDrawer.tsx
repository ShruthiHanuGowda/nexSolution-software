import { FunctionComponent } from 'react';

import {
  Body2,
  Box,
  Button,
  ButtonBase,
  Drawer,
  FormControlLabel,
  InputText,
  MenuItem,
  Select,
  Subtitle2,
  Switch,
} from '@flyksoft/design';
import { Grid } from '@flyksoft/design/components/importer';
import { CloseSvg } from '@flyksoft/icons/svg';

import { TableFilterDrawerProps } from './TableFilterDrawer.types';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
const InfoArray = [
  {
    title: 'Date',
    info: '2/13/2024',
  },
  {
    title: 'Name',
    info: 'Test',
  },
  {
    title: 'Expenses type',
    info: 'Stationary Expenses',
  },
  {
    title: 'Employee',
    info: 'Saniya-V',
  },
  {
    title: 'Payment method',
    info: 'Cash',
  },
  {
    title: 'Amount',
    info: 'AED 50.00',
  },
  {
    title: 'Vat',
    info: 'AED 5.00',
  },
  {
    title: 'Total',
    info: 'AED 55.00',
  },
];

export const ExpenseDrawer: FunctionComponent<TableFilterDrawerProps> = (
  props
) => {
  const list = () => (
    <Box
      sx={{
        pl: { lg: 3, xs: 2 },
        pt: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
      }}
      role='presentation'
    >
      <Box sx={{display : 'flex' , flexDirection : "row" , justifyContent: "space-between"}}>
        <Box sx={{display : 'flex'}}>
          <ButtonBase onClick={props.onClose}>
            <CloseSvg />
          </ButtonBase>
          <Subtitle2 ml={2}>View</Subtitle2>
        </Box>
        <Box>
          <EditSvg />
        </Box>
      </Box>
      <Grid container direction='column'>
        {InfoArray.map((inf) => {
          return (
            <Grid item mt={2}>
              <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
                {inf.title}
              </Body2>
              <Body2 fontSize={15} fontWeight={500} mt={1}>
                {inf.info}
              </Body2>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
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
          open={props.open}
          onClose={props.onClose}
        >
          {list()}
        </Drawer>
      </div>
    </>
  );
};
