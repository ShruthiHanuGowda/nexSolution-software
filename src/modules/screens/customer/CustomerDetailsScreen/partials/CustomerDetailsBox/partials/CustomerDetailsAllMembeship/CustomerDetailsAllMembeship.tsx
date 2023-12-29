import { useEffect } from 'react';
import { useRecoilState } from 'recoil';

import { Container, Grid } from '@flyksoft/design';
import { headerTitleAtom } from '@flyksoft/system/store/atoms/global/headerTitle.atom';

import { PricingBox } from './partials/PricingBox';

export const CustomerDetailsAllMembeship = () => {
  const [, setHeaderTitle] = useRecoilState(headerTitleAtom);
  useEffect(() => {
    setHeaderTitle({
      title: 'Customer',
      subTitle: 'Customer Details',
      describe: '. See All Membership',
    });
  }, []);

  return (
    <Container
      maxWidth='lg'
      sx={{
        pl: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
        pb: 2,
      }}
    >
      <Grid container spacing={2} sx={{ justifyContent: 'center' }}>
        <Grid item lg={4} md={6}>
          <PricingBox
            color='bronze'
            points={10}
            title='Bronze'
            period='Monthly'
            servicesInGroup='5'
            options={['Nails', 'WAXING / THREADING', 'HAIR TREATMENT']}
            off={10}
          />
        </Grid>
        <Grid item lg={4} md={6}>
          <PricingBox
            color='silver'
            points={10}
            title='Silver'
            period='Monthly'
            servicesInGroup='5'
            options={['Nails', 'WAXING / THREADING', 'HAIR TREATMENT']}
            off={10}
          />
        </Grid>
        <Grid item lg={4} md={6}>
          <PricingBox
            color='gold'
            points={10}
            title='Gold'
            period='Yearly'
            servicesInGroup='5'
            options={['Nails', 'WAXING / THREADING', 'HAIR TREATMENT']}
            off={10}
          />
        </Grid>
      </Grid>
    </Container>
  );
};
