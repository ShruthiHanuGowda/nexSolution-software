import { FunctionComponent, useState } from 'react';
import { Body2 } from '@flyksoft/design';
import { InputText } from '@flyksoft/design';
import {
  Button,
  ButtonBase,
  Drawer,
} from '@flyksoft/design';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { Subtitle2 } from '@flyksoft/design';
import { DropMenue } from '@flyksoft/modules/Components';
import { EditSvg, DeleteSvg } from '@flyksoft/icons/svg';
import { TableSimple } from './partials/Table/Table'; 

const TABLE_HEADERS = [
  'Date',
  'Type',
  'Amount',
];

const TABLE_ROWS = [
  {
    Date: '-',
    Type: 'Cash sales',
    Amount: 'AED 00.00',
  },
  {
    Date: '02/09/2024',
    Type: 'Pay in',
    Amount: 'AED 50.00',
  },
];

export const CurrentCashDrawer: FunctionComponent<any> = (
  props
) => {
  const DropMenueItems = [
    {
      lable: 'Edit',
      icon: <EditSvg />,
      onClick: () => console.log('peaceful like wind'),
    },
    {
      lable: 'Delete',
      icon: <DeleteSvg />,
      onClick: () => console.log('deletion'),
    },
  ];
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
          <Box
            sx={{
              pl: { lg: 1, xs: 1 },
              pt: { lg: 5, xs: 1 },
              pr: { lg: 1, xs: 1 },
            }}
            role='presentation'
          >
            <Box
              sx={{
                display: 'flex',
                gap: 3,
                pb: { lg: 5, xs: 4 },
                flexDirection: 'row',
                justifyContent: 'space-between'
              }}
            >
              <Subtitle2>Current cash drawer</Subtitle2>
              <DropMenue items={DropMenueItems} />
            </Box>
            <Grid container>
              <Grid item>
                <Body2 fontWeight={600} fontSize={13} sx={{
                  color: '#808080'
                }}>
                  Expected
                </Body2>
                <Body2 fontSize={13} fontWeight={500}>
                  AED 150.00
                </Body2>
              </Grid>
              <Grid mt={3} item lg={12}>
                <TableSimple rows={TABLE_ROWS} headers={TABLE_HEADERS} />
              </Grid>
            </Grid>
          </Box>
        </Drawer>
      </div>
    </>
  );
};
