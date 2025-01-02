import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@mui/system';
import {
  postGiftcardNumber,
  posttoggleGiftcardNumber,
} from 'apis/settings/giftCards/getGiftCards';

import { Body2 } from '@flyksoft/design/components';
import {
  FormControlLabel,
  Grid,
  Switch,
} from '@flyksoft/design/components/importer';

const GiftCardsPreferences = () => {
  const theme = useTheme();
  const [toggleControl, setToggleControl] = useState(true);
  const { t } = useTranslation();

  const getGiftcardautoGenerateNumberStatus = async () => {
    const result = await postGiftcardNumber();
    setToggleControl(result.autoGenerateNumber);
  };
  useEffect(() => {
    getGiftcardautoGenerateNumberStatus();
  }, []);

  return (
    <>
      <Grid container px={3} pb={40} direction={'column'}>
        <Grid item>
          <Body2 mt={4} fontSize={20} fontWeight={600}>
            {t('Preferences')}
          </Body2>
        </Grid>
        <Grid item mt={4}>
          <Grid
            container
            p={2}
            lg={8}
            sx={{
              borderRadius: (theme: any) => theme.spacing(2.5),
              border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
              backgroundColor: (theme: any) => theme.palette.background.paper,
              width: '600px', // Default width for larger screens
              [theme.breakpoints.down('sm')]: {
                width: 'auto', // Set width to auto for screens under 800px
              },
              height: 'fit-content',
            }}
            direction='column'
          >
            <Grid item>
              <Body2 fontWeight={600} fontSize={20} mt={2}>
                {t('Gift Card Numbers')}
              </Body2>
            </Grid>
            <Grid>
              <Body2
                fontWeight={500}
                sx={{ color: '#808080' }}
                fontSize={15}
                mt={3}
              >
                {t(
                  'Enable the toggle below to automatically generate a 6 digit number when selling gift cards.'
                )}
              </Body2>
            </Grid>
            <Grid container my={3} gap={2}>
              <FormControlLabel
                value={'hi'}
                sx={{
                  '& .MuiTypography-root': {
                    fontSize: '14px',
                    fontWeight: 600,
                  },
                  marginTop: '20px',
                }}
                control={
                  <Switch
                    checked={toggleControl}
                    onChange={() => {
                      setToggleControl((prev) => {
                        posttoggleGiftcardNumber(!prev);
                        return !prev;
                      });
                    }}
                  />
                }
                label={t('Automatically generate gift card number')}
              />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default GiftCardsPreferences;