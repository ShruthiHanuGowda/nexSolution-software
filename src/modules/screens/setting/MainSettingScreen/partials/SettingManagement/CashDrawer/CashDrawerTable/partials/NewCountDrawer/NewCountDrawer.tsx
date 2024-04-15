import { FunctionComponent, useState } from 'react';
import { Body2 } from '@flyksoft/design';
import { InputText } from '@flyksoft/design';
import {
  Button,
  ButtonBase,
  Drawer,
} from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { Subtitle2 } from '@flyksoft/design';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import { AddSquare } from '@flyksoft/icons/svg';

interface ITier {
  id: number;
  billVal: string;
  quanVal: string;
}

export const NewCountDrawer: FunctionComponent<any> = (
  props
) => {
  const [tiers, setTiers] = useState<ITier[]>([{ id: 1, billVal: 'AED 1000', quanVal: 'AED 100' }]);
  const handleBillChange = (id, value) => {
    setTiers((prevState) => (
      prevState.map((tier) => {
        if (tier.id === id) {
          return {
            ...tier,
            billVal: value
          }
        } else return tier
      })
    ))
  }
  const handlQuanChange = (id, value) => {
    setTiers((prevState) => (
      prevState.map((tier) => {
        if (tier.id === id) {
          return {
            ...tier,
            quanVal: value,
          };
        } else return tier;
      })
    ))
  }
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
              pl: { lg: 3, xs: 2 },
              pt: { lg: 5, xs: 2 },
              pr: { lg: 3, xs: 2 },
            }}
            role='presentation'
          >
            <Box
              sx={{
                display: 'flex',
                gap: 3,
                pb: { lg: 5, xs: 4 },
              }}
            >
              <ButtonBase onClick={props.onClose}>
                <CloseSvg />
              </ButtonBase>
              <Subtitle2>New Count</Subtitle2>
            </Box>
            <Grid>
              {tiers.map((tier: ITier) => (
                <Grid container mt={2} lg={12} direction={"row"}>
                  <Grid lg={7}>
                    <Body2
                      sx={{
                        color: (theme: any) => theme.palette.text.primary,
                        fontWeight: 500,
                        fontSize: 13,
                      }}
                      mb={1}
                    >
                      Bill amount
                    </Body2>
                    <InputText
                      value={tier.billVal}
                      onChange={(e) => handleBillChange(tier.id, e.target.value)}
                      size='small'
                    />
                  </Grid>
                  <Grid lg={4} ml={1}>
                    <Body2
                      sx={{
                        color: (theme: any) => theme.palette.text.primary,
                        fontWeight: 500,
                        fontSize: 13,
                      }}
                      mb={1}
                    >
                      Quantity
                    </Body2>
                    <InputText
                      value={tier.quanVal}
                      onChange={(e) => handlQuanChange(tier.id, e.target.value)}
                      size='small'
                    />
                  </Grid>
                </Grid>
              ))}
              <Grid item mt={2}>
                <ClickText
                  ClickIcon={<AddSquare style={{ width: 15, height: 15 }} />}
                  onClick={() => setTiers((prevState) => [...prevState, { id: prevState.length + 1, billVal: '', quanVal: '' }])}
                  text="Add tier"
                />
              </Grid>
              <Grid item lg={12} mt={3} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
                <Body2 fontSize={16} fontWeight={500}>
                  Expected
                </Body2>
                <Body2 fontSize={16} fontWeight={500}>
                  AED 00.00
                </Body2>
              </Grid>
              <Grid item lg={12} mt={3} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
                <Body2 fontSize={16} fontWeight={500}>
                  Actual
                </Body2>
                <Body2 fontSize={16} fontWeight={500}>
                  AED 00.00
                </Body2>
              </Grid>
              <Grid item lg={12} mt={3} sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
                <Body2 fontSize={16} fontWeight={500}>
                  Difference
                </Body2>
                <Body2 fontSize={16} fontWeight={500} sx={{
                  color: '#EB5F8C'
                }}>
                  - AED 00.00
                </Body2>
              </Grid>
              <Grid mt={3}>
                <Body2 fontSize={13} fontWeight={500} mb={1}>
                  Notes
                </Body2>
                <InputText
                  multiline
                  rows={2}
                  onChange={(e) => console.log('hi')}
                  size='small'
                  placeholder='Enter additional notes(optional)'
                />
              </Grid>
              <Box mt={20} sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
                <Button variant='outlined'>Cancel</Button>
                <Button
                  sx={{ borderRadius: '10px !important', px: 4 }}
                  variant='contained'
                >
                  Add
                </Button>
              </Box>
            </Grid>
          </Box>
        </Drawer>
      </div >
    </>
  );
};
