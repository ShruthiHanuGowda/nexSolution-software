import { useState, FunctionComponent } from 'react';
import {
  Body2,
  Box,
  ButtonBase,
  Drawer,
  Subtitle2,
  Grid
} from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';
import SalonImage from '../../../../../../../../../../public/SalonImage.jpg'

export const CampaignInfoDrawer: FunctionComponent<any> = (
  props
) => {
  const list = () => (
    <Box
      sx={{
        pl: { lg: 3, xs: 2 },
        pt: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
        overflow: 'hidden',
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
        <Subtitle2>Campaign Details</Subtitle2>
      </Box>
      <Body2 fontSize={20} fontWeight={500}>
        Test
      </Body2>
      <Body2>
        Sent on Saturday Feb 10, 2024, 11:30 AM
      </Body2>
      <Grid sx={{
        width: '15rem'
      }} onClick={() => console.log('sdfs')}>
        <img
          src={SalonImage}
          style={{
            width: '100%',
            objectFit: "containe"
          }}
        />
      </Grid>
    </Box >
  );
  return (
    <>
      <div>
        <Drawer
          sx={{
            '.MuiPaper-root': {
              width: { lg: '360px', xs: '100%' },
              overflow: 'hidden'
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
