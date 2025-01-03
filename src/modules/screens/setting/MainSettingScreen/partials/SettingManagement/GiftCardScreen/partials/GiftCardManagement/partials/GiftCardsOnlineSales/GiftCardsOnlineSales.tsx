import { useTheme } from '@mui/system';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { Body2, InputText } from '@flyksoft/design/components';
import {
  Box,
  FormControlLabel,
  Grid,
  Switch,
} from '@flyksoft/design/components/importer';

const GiftCArdsOnlineSales = () => {
  const theme = useTheme();
  const [note, setNote] = useState('');
  const { t } = useTranslation();
  return (
    <>
      <Grid container px={3} pb={0} direction={'column'}>
        <Grid item>
          <Body2 mt={4} fontSize={20} fontWeight={600}>
            {t('Online Sales')}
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
                {t('Enable Online Sales')}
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
                  'Allow customers to purchase gift cards through a direct link, embedded on your website, or through online booking (if enabled).'
                )}
              </Body2>
            </Grid>
            <Grid item>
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
                  <Switch checked={true} onChange={() => { }} />
                }
                label={t('Enabled')}
              />
            </Grid>
            <Grid item mt={2}>
              <Body2
                sx={{
                  color: '#808080',
                }}
                mb={1}
              >
                {t('Gift Cards link for sharing')}
              </Body2>
              <Link
                style={{
                  color: 'black',
                  fontSize: 15,
                  fontFamily: 500,
                  marginTop: '1rem',
                }}
                to='http://customers.flyksoft.com/gift-cards/897beauty'
                target='_blank'
              >
                http://customers.flyksoft.com/gift-cards/897beauty
              </Link>
            </Grid>
            <Grid item mt={3}>
              <Box
                sx={{
                  backgroundColor: '#F0F0F0',
                  borderRadius: (theme: any) => theme.spacing(1),
                  borderBottomRightRadius: 0,
                  borderBottomLeftRadius: 0,
                }}
                p={2}
              >
                <Body2 fontSize={14} fontWeight={600}>
                  {t('Flyksoft Pay account required')}
                </Body2>
              </Box>
              <Box
                sx={{
                  borderRadius: (theme: any) => theme.spacing(1),
                  border: (theme: any) =>
                    `2px solid ${theme.palette.grey[200]}`,
                  borderTopRightRadius: 0,
                  borderTopLeftRadius: 0,
                }}
                p={2}
              >
                <Body2 fontSize={14} fontWeight={600}>
                  {t(
                    'A Flyksoft pay account is required to use Online Gift Cards.'
                  )}
                </Body2>
                <Body2
                  mt={2}
                  sx={{
                    color: '#5546A0',
                    borderBottom: '1px solid #5546A0',
                    width: 'fit-content',
                  }}
                >
                  {t('Sign up for Flyksoft pay')}
                </Body2>
              </Box>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
      <Grid container px={3} pt={0} direction={'column'}>
        <Grid item mt={1}>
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
                {t('Website Integration')}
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
                  'Integrate online sales of gift cards directly on your website as an overlay window that appears when people click any button or link, allowing them to buy a gift card without leaving your website.'
                )}
              </Body2>
            </Grid>
            <Grid item>
              <Body2 fontWeight={600} fontSize={20} mt={3}>
                {t('Step 1')}
              </Body2>
            </Grid>
            <Grid>
              <Body2
                mb={2}
                fontWeight={500}
                sx={{ color: '#808080' }}
                fontSize={15}
                mt={3}
              >
                {t(
                  'Add this code to your website (copy & paste to HTML header)'
                )}
                :
              </Body2>
            </Grid>
            <Grid item>
              <InputText
                size='small'
                placeholder=''
                value={note}
                onChange={(e) => {
                  setNote(e.target.value);
                }}
                multiline
                rows={3}
              />
            </Grid>
            <Grid item mt={2}>
              <Body2
                sx={{
                  color: '#808080',
                }}
                mb={1}
              >
                {t(
                  'Please note: if you have already added this code for embedded online booking, this step is not needed and you can just use the embed link below.'
                )}
              </Body2>
            </Grid>
            <Grid item mt={2}>
              <Body2 fontWeight={600} fontSize={20} my={2}>
                {t('Step 2')}
              </Body2>
            </Grid>
            <Grid item>
              <Body2
                sx={{
                  color: '#808080',
                }}
                mb={1}
                fontSize={14}
                fontWeight={500}
              >
                {t(
                  'Use this link for any buttons or links that you would like to open in an overlay'
                )}
                :
              </Body2>
            </Grid>
            <Grid item mt={1.5}>
              <Body2
                sx={{
                  color: '#808080',
                }}
                fontSize={16}
                fontWeight={500}
              >
                {t('Gift Cards link for sharing')}
              </Body2>
            </Grid>
            <Grid item mt={0.3}>
              <Body2 fontSize={15} mt={1}>
                http://customers.flyksoft.com/gift-cards/897beauty
              </Body2>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
export default GiftCArdsOnlineSales;
