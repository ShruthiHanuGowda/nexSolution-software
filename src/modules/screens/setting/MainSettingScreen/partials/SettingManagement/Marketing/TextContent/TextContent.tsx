import { useState } from 'react';
import { useNavigate } from 'react-router';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import { useAtom } from 'jotai';

import { Body2, Box, Button, Grid } from '@flyksoft/design/components';
import { WYSEditor } from '@flyksoft/modules/Components';
import ErrorTitle from '@flyksoft/modules/Components/ErrorTitle/ErrorTitle';
import { ROUTES } from '@flyksoft/routes/router';

import { campaignFilterAtom } from '../EmailAndTextMarketing/EmailAndTextMarketing';
import { MarketingSidebar } from '../MarketingSidebar/MarketingSidebar';

export const TextContent = ({ edit }) => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const navigate = useNavigate();
  const [campaignFilter, setCampaignFilter] = useAtom(campaignFilterAtom);
  const [hasError, setHasError] = useState(false);
  const handleNextStep = () => {
    if (campaignFilter.content === '') {
      setHasError(true);
    } else {
      navigate(ROUTES.SETTING_MARKETING_TEXT_CONTENT_PREVIEW.main.href);
    }
  };
  return (
    <>
      <Grid
        container
        sx={{
          backgroundColor: (theme: any) => theme.palette.grey[100],
          mr: { lg: 3, xs: 2 },
          ml: { lg: 3, xs: 2 },
          width: 'auto',
          justifyContent: {
            xs: 'center',
            lg: 'start',
          },
        }}
      >
        {matches && (
          <Grid item xl={2.5} lg={3} md={3}>
            <MarketingSidebar />
          </Grid>
        )}
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2}>
          <Grid
            p={2}
            mt={2}
            my={5}
            sx={{
              borderRadius: (theme: any) => theme.spacing(2.5),
              border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
              backgroundColor: (theme: any) => theme.palette.background.paper,
              width: '700px',
            }}
            container
          >
            <Grid item>
              <Body2 fontSize={20} fontWeight={600}>
                Content
              </Body2>
              <Body2
                sx={{
                  color: '#808080',
                }}
                mt={3}
                fontSize={13}
                fontWeight={500}
              >
                Text Message
              </Body2>
            </Grid>
            <Grid item lg={12} gap={2} mt={2}>
              <WYSEditor
                placeholder={'Enter the text of marketing text message'}
                value={campaignFilter?.content}
                onChange={(value: string) => {
                  setHasError(false);
                  setCampaignFilter((prevState) => {
                    return {
                      ...prevState,
                      content: value,
                    };
                  });
                }}
              />
              {hasError && (
                <ErrorTitle>please enter some content to continue</ErrorTitle>
              )}
            </Grid>
            <Grid
              item
              lg={12}
              sx={{
                width: 'auto',
              }}
              direction='column'
            >
              <Box
                sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}
              >
                <Button variant='outlined' onClick={() => navigate(-1)}>
                  Back
                </Button>
                <Button
                  sx={{ borderRadius: '10px !important', px: 4 }}
                  variant='contained'
                  onClick={() => {
                    handleNextStep();
                  }}
                >
                  Next
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
