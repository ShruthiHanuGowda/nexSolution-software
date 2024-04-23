import { FunctionComponent, useState } from 'react';

import { Body2, Box, ButtonBase, Drawer, Subtitle2 } from '@flyksoft/design';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { CloseSvg, EditSvg } from '@flyksoft/icons/svg';

import { Customization } from './Customization';
import { Info } from './Info';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';
import { InputText } from '@flyksoft/design';
export const InternalNotificationDrawer: FunctionComponent<{
  open: boolean;
  onClose: () => void;
}> = (props) => {
  const [customize, setCustomize] = useState(false);
  const [editEmail, setEditEmail] = useState(false);
  const list = () => (
    <Box
      sx={{
        pl: { lg: 3, xs: 2 },
        pt: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
        overflow: 'scroll',
      }}
      role='presentation'
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 3,
          pb: { lg: 5, xs: 4 },
        }}
      >
        <Box sx={{ display: 'flex' }}>
          <ButtonBase onClick={props.onClose}>
            <CloseSvg />
          </ButtonBase>
          <Subtitle2>Internal notification to specific email address</Subtitle2>
        </Box>
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
        {!editEmail ?
          <>
            <Box sx={{ display: 'block' }}>
              <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
                Email recipients
              </Body2>
              <Body2 mt={2}>
                None
              </Body2>
            </Box>
            {!editEmail && <EditButton onClick={() => setEditEmail(true)} />}
          </>
          :
          <>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', flexDirection: 'row ' }}>
              <Box>
                <Body2 mb={2} fontWeight={500} fontSize={13}>
                  Recipients
                </Body2>
                <InputText size="small" placeholder='Enter phone number' />
                <Body2 fontSize={12} fontWeight={500}>
                  Enter phone number, separated by commas
                </Body2>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
                <Button variant='outlined' onClick={() => setEditEmail(false)}>
                  Cancel
                </Button>
                <Button
                  sx={{ borderRadius: '10px !important', px: 4 }}
                  variant='contained'
                >
                  Save
                </Button>
              </Box>
            </Box>
          </>
        }
      </Box>

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
        mt={4}
      >
        {!customize ? (
          <Body2 sx={{
            color: '#808080'
          }} fontSize={16} fontWeight={500}>
            This message cannot be customized.
          </Body2>
        ) : (
          <Box>&nbsp;</Box>
        )}
        <Body2
          fontSize={16}
          fontWeight={600}
          sx={{
            color: '#5546A0',
            borderBottom: '1px solid #5546A0',
          }}
        >
          Send a test
        </Body2>
      </Box>
      {customize ? <Customization /> : <Info />}
    </Box>
  );
  return (
    <>
      <div>
        <Drawer
          sx={{
            '.MuiPaper-root': {
              width: { lg: '660px', xs: '100%' },
              overflow: 'scroll',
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
