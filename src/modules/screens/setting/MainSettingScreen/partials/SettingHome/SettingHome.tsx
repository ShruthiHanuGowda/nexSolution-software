import { Grid } from '@flyksoft/design/components/importer';
import { WrenchSvg } from '@flyksoft/icons/svg/common/WrenchSvg';
import {
  Body2,
  Body1,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';

export const SettingHome = () => {
  return (
    <Grid
      container
      sx={{ backgroundColor: (theme: any) => theme.palette.grey[100] }}
    >
      <Grid
        sx={{
          borderRadius: (theme: any) => theme.spacing(2.5),
          backgroundColor: (theme: any) => theme.palette.background.paper,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
        }}
        p={2}
      >
        <WrenchSvg style={{ width: 40, height: 40 }} />
        <Body1 fontSize={20} fontWeight={500} mt={2}>
          Business Setup
        </Body1>
        <Body2 fontSize={14} fontWeight={500} sx={{ color: '#808080' }}>
          Business details, Branches, Phone numbers, and more
        </Body2>
      </Grid>
    </Grid>
  );
};
