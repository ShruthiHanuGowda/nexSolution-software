import { FunctionComponent } from 'react';
import { Skeleton, styled } from '@mui/material';

import { Body2, Box, ButtonBase, Subtitle2 } from '@flyksoft/design';
import { Grid } from '@flyksoft/design/components/importer';
import { CloseSvg } from '@flyksoft/icons/svg';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';

const DrawerExpanseSkeleton: FunctionComponent = () => {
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
          <ButtonBase>
            <CloseSvg />
          </ButtonBase>
          <Subtitle2 ml={2}>View</Subtitle2>
        </Box>
        <Box>
          <EditSvg />
        </Box>
      </Box>
      <Grid container direction='column'>
        <Grid item mt={2}>
          <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
            Date
          </Body2>
          <StyledSkeleton variant='text' width={60} />
        </Grid>
        <Grid item mt={2}>
          <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
            Name
          </Body2>
          <StyledSkeleton variant='text' width={80} />
        </Grid>
        <Grid item mt={2}>
          <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
            Expenses type
          </Body2>
          <StyledSkeleton variant='text' width={40} />
        </Grid>
        <Grid item mt={2}>
          <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
            Employee
          </Body2>
          <StyledSkeleton variant='text' width={90} />
        </Grid>
        <Grid item mt={2}>
          <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
            Payment method
          </Body2>
          <StyledSkeleton variant='text' width={30} />
        </Grid>
        <Grid item mt={2}>
          <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
            Amount
          </Body2>
          <StyledSkeleton variant='text' width={30} />
        </Grid>
        <Grid item mt={2}>
          <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
            Vat
          </Body2>
          <StyledSkeleton variant='text' width={25} />
        </Grid>{' '}
        <Grid item mt={2}>
          <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
            Total
          </Body2>
          <StyledSkeleton variant='text' width={40} />
        </Grid>
      </Grid>
    </Box>
  );
};

export default DrawerExpanseSkeleton;

const StyledSkeleton = styled(Skeleton)({
  marginTop: 16,
});
