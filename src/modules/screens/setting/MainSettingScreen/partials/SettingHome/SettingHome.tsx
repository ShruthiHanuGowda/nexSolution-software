import { Grid } from '@flyksoft/design/components/importer';
import { WrenchSvg } from '@flyksoft/icons/svg/common/WrenchSvg';
import {
  Body2,
  Body1,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { settingList } from './SettingHomeList';
export const SettingHome = () => {
  return (
    <Grid
      container
      sx={{ backgroundColor: (theme: any) => theme.palette.grey[100] }}
      gap={4}
      justifyContent='center'
    >
      {settingList.map((settingItem) => {
        return (
          <Grid
            sx={{
              borderRadius: (theme: any) => theme.spacing(2.5),
              backgroundColor: (theme: any) => theme.palette.background.paper,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexDirection: 'column',
              minWidth: '350px',
              minHeight: '250px',
            }}
            p={2}
            mt={2}
          >
            {settingItem.icon}
            <Body1 mb={2} fontSize={20} fontWeight={500} mt={2}>
              {settingItem.title}
            </Body1>
            <Body2
              fontSize={14}
              fontWeight={500}
              sx={{
                color: '#808080',
                maxWidth: '250px',
                textAlign: 'center',
                marginBottom: '2rem',
              }}
            >
              {settingItem.sub}
            </Body2>
          </Grid>
        );
      })}
    </Grid>
  );
};
