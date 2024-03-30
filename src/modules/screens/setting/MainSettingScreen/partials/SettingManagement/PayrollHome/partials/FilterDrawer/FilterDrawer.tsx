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
import { FormControlLabel, Switch } from '@flyksoft/design';


export const FilterDrawer = (
  props
) => {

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
              <Subtitle2>Filter</Subtitle2>
            </Box>
            <Grid item>
              Report settings
            </Grid>
            <Grid item>
              <FormControlLabel
                sx={{
                  marginTop: '2rem',
                  '& .MuiTypography-root': {
                    fontSize: '16px',
                    fontWeight: 600,
                  },
                }}
                control={
                  <Switch defaultChecked={false} sx={{ mr: 3 }} size='medium' />
                }
                label='Include all employee'
              />
              <Body2 fontSize={14} fontWeight={500} sx={{
                color: '#808080',
                marginLeft: '4.5rem'
              }}>
                Show all employee for the selected time period,
                regardless of whether they have any
                compensation data.
              </Body2>
            </Grid>
            <Grid item>
              <FormControlLabel
                sx={{
                  marginTop: '1rem',
                  '& .MuiTypography-root': {
                    fontSize: '16px',
                    fontWeight: 600,
                  },
                }}
                control={
                  <Switch defaultChecked={false} sx={{ mr: 3 }} size='medium' />
                }
                label='Include days with no compensation'
              />
              <Body2 fontSize={14} fontWeight={500} sx={{
                color: '#808080',
                marginLeft: '4.5rem'
              }}>
                Show all days for the selected time period,
                regardless of whether there is any compensation
                for that particular day.
              </Body2>
            </Grid>
            <Grid item>
              <FormControlLabel
                sx={{
                  marginTop: '1rem',
                  '& .MuiTypography-root': {
                    fontSize: '16px',
                    fontWeight: 600,
                  },
                }}
                control={
                  <Switch defaultChecked={false} sx={{ mr: 3 }} size='medium' />
                }
                label='Expand all sections'
              />
              <Body2 fontSize={14} fontWeight={500} sx={{
                color: '#808080',
                marginLeft: '4.5rem'
              }}>
                Always show the expanded view of the report
                including all staff and day details.
              </Body2>
            </Grid>
            <Grid>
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
      </div>
    </>
  );
};
