import { FunctionComponent, useState } from 'react';
import { Body2 } from '@flyksoft/design';
import {
  Drawer,
} from '@flyksoft/design';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { Subtitle2 } from '@flyksoft/design';
import { DropMenue } from '@flyksoft/modules/Components';
import { EditSvg, DeleteSvg } from '@flyksoft/icons/svg';
import { TableSimple } from '../CurrentCashDrawer/partials/Table/Table';
import { ProfileSvg } from '@flyksoft/icons/svg/common/ProfileSvg';
import { GetPermissionModal } from '@flyksoft/modules/Components';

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
];

export const CountDetailDrawer: FunctionComponent<any> = (
  props
) => {
  const [permModal, setPermModal] = useState<boolean>(false);

  const DropMenueItems = [
    {
      lable: 'Delete',
      icon: <></>,
      onClick: () => setPermModal(true),
    },
    {
      lable: 'Print',
      icon: <></>,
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
              <Subtitle2>Count Details</Subtitle2>
              <DropMenue items={DropMenueItems} />
            </Box>
            <Grid container direction={"column"}>
              <Grid item>
                <Body2 mb={1} fontWeight={600} fontSize={13} sx={{
                  color: '#808080'
                }}>
                  Date
                </Body2>
                <Body2 fontSize={13} fontWeight={500}>
                  February 9, 2024 - 11:30 AM
                </Body2>
              </Grid>
              <Grid item mt={3}>
                <Body2 mb={1} fontWeight={600} fontSize={13} sx={{
                  color: '#808080'
                }}>
                  Actual
                </Body2>
                <Body2 fontSize={13} fontWeight={500}>
                  AED 220.00 (-AED 800.00)
                </Body2>
              </Grid>
              <Grid item mt={3}>
                <Body2 mb={1} fontWeight={600} fontSize={13} sx={{
                  color: '#808080'
                }}>
                  Expected
                </Body2>
                <Body2 fontSize={13} fontWeight={500}>
                  AED 50.00
                </Body2>
              </Grid>
              <Grid item mt={3}>
                <Body2 mb={1} fontWeight={600} fontSize={13} sx={{
                  color: '#808080'
                }}>
                  Count breakdown
                </Body2>
                <Grid container>
                  <Grid sx={{ display: 'flex' }}>
                    <Body2 fontWeight={600} fontSize={13} sx={{
                      color: '#808080'
                    }}>
                      AED 50.00:
                    </Body2>
                    <Body2 fontWeight={600} fontSize={13}>
                      30
                    </Body2>
                  </Grid>
                  <Grid ml={1} sx={{ display: 'flex' }}>
                    <Body2 fontWeight={600} fontSize={13} sx={{
                      color: '#808080'
                    }}>
                      AED 5.00:
                    </Body2>
                    <Body2 fontWeight={600} fontSize={13}>
                      50
                    </Body2>
                  </Grid>
                  <Grid ml={1} sx={{ display: 'flex' }}>
                    <Body2 fontWeight={600} fontSize={13} sx={{
                      color: '#808080'
                    }}>
                      AED 1.00:
                    </Body2>
                    <Body2 fontWeight={600} fontSize={13}>
                      3
                    </Body2>
                  </Grid>
                </Grid>
              </Grid>
              <Grid item mt={3}>
                <TableSimple rows={TABLE_ROWS} headers={TABLE_HEADERS} />
              </Grid>
              <Grid container mt={4} >
                <ProfileSvg />
                <Box ml={2}>
                  <Body2 fontSize={12} fontWeight={500}>
                    Created by Admin
                  </Body2>
                  <Body2 fontSize={12} fontWeight={500}>
                    on February 9, 2024, 10:30 AM
                  </Body2>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Drawer>
        <GetPermissionModal
          open={permModal}
          onPermission={() => console.log('perm')}
          onCancelation={() => setPermModal(false)}
          onClose={() => setPermModal(false)}
          title={"Delete Count"}
          subtitle={"Are you sure you want to delete this count?"}
          permButtonText={"Delete"}
        />
      </div>
    </>
  );
};
