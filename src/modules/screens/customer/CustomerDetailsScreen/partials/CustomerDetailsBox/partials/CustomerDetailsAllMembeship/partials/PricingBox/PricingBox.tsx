import { FunctionComponent } from 'react';
import { Button } from '@mui/material';

import { Body1, Box, Divider, Subtitle1, Subtitle2 } from '@flyksoft/design';

import { PricingBoxProps } from './PricingBox.type';

export const PricingBox: FunctionComponent<PricingBoxProps> = (props) => {
  const color = {
    bronze: '#E8845E',
    silver: '#D9D9D9',
    gold: '#F9CD1A',
  };

  return (
    <Box
      sx={{
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        borderRadius: (theme) => theme.spacing(1.9),
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          display: 'grid',
          pt: 3,
          gap: 2,
          placeItems: 'center',
          background: color[props.color],
          position: 'relative',
          zIndex: 2,
          '&::after': {
            display: 'block',
            content: "' '",
            width: '0',
            height: '0',
            borderLeft: '240px solid transparent',
            borderRight: '240px solid transparent',
            borderTop: `70px solid ${color[props.color]}`,
            position: 'absolute',
            bottom: -64,
            zIndex: -1,
          },
        }}
      >
        <Subtitle1 sx={{ fontWeight: 700 }}>{props.title}</Subtitle1>
        <Body1>{props.period}</Body1>
        <Body1 fontWeight={600} sx={{ mb: -2 }}>
          {props.servicesInGroup} service in each group
        </Body1>
      </Box>
      <Box
        sx={{
          pt: 15,
          pl: 9,
          pb: 5,
          display: 'grid',
          gap: 2,
          alignItems: 'center',
        }}
      >
        {props.options.map((i) => (
          <Body1 fontWeight={600}>{i}</Body1>
        ))}
      </Box>
      <Box
        sx={{
          mt: 6,
          px: 8,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        <Divider />
        <Subtitle2 sx={{ py: 3 }} fontWeight={600}>
          {props.off}% Off
        </Subtitle2>
        <Divider />
        <Subtitle2 sx={{ py: 3 }} fontWeight={600}>
          {props.points} Point
        </Subtitle2>
        <Divider />
        <Box sx={{ py: 3, display: 'grid', gap: 2 }}>
          <Subtitle2 fontWeight={500}>Membership Fee</Subtitle2>
          <Subtitle2 fontWeight={600}>AED 90.00</Subtitle2>
        </Box>
        <Button
          sx={{ mt: 5, mb: 3, py: 1.7 }}
          size='medium'
          variant='contained'
        >
          Choose Membership
        </Button>
      </Box>
    </Box>
  );
};
