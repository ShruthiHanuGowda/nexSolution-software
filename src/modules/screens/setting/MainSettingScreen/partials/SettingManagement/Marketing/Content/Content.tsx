import { useState } from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import { MarketingSidebar } from '../MarketingSidebar/MarketingSidebar';
import { useTheme } from '@mui/system';
import {
  Button,
  Box,
  Grid,
  Body2
} from '@flyksoft/design/components';
import { VectorIcon } from '@flyksoft/icons/svg';
import BeautyClinicImage from '../../../../../../../../../public/BeautyClinic.jpg';
import { Modal } from '@flyksoft/design';
import { TemplateModal } from './partials/TemplateModal/TemplateModal';

export const ContentMarketing = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const [templateModalOpen, setTemplateModalOpen] = useState(false)
  const theme = useTheme();

  return (
    <>
      <Grid
        container
        sx={{
          border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
          borderRadius: (theme: any) => theme.spacing(4.5),
          boxShadow: (theme: any) => theme.shadows[11],
          backgroundColor: (theme: any) => theme.palette.grey[100],
          overflow: 'hidden',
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
              width: 'auto',
            }}
            container>
            <Grid item>
              <Body2 fontSize={20} fontWeight={600}>
                Content
              </Body2>
              <Body2 mt={2} fontSize={13} fontWeight={500}>
                Choose where to start:
              </Body2>
            </Grid>
            <Grid container gap={2} mt={2}>
              <Grid
                item
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: '#F7F7F9',
                  height: '20rem',
                  width: '15rem',
                  borderRadius: '5px',
                }}>
                <VectorIcon />
                <Body2 mt={2}>
                  Make your own
                </Body2>
                <Body2>
                  Template
                </Body2>
              </Grid>
              <Grid onClick={() => setTemplateModalOpen(true)}>
                <img
                  src={BeautyClinicImage}
                  style={{
                    height: '20rem',
                    width: '15rem',
                  }}
                />
              </Grid>
              <Grid>
                <img
                  src={BeautyClinicImage}
                  style={{
                    height: '20rem',
                    width: '15rem',
                  }}
                />
              </Grid>
              <Grid>
                <img
                  src={BeautyClinicImage}
                  style={{
                    height: '20rem',
                    width: '15rem',
                  }}
                />
              </Grid>
              <Grid>
                <img
                  src={BeautyClinicImage}
                  style={{
                    height: '20rem',
                    width: '15rem',
                  }}
                />
              </Grid>
              <Grid>
                <img
                  src={BeautyClinicImage}
                  style={{
                    height: '20rem',
                    width: '15rem',
                  }}
                />
              </Grid>
            </Grid>
            <Grid
              item
              lg={12}
              sx={{
                width: 'auto',
              }}
              direction='column'
            >
              <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
                <Button variant='outlined' onClick={() => console.log('')}>
                  Back
                </Button>
                <Button
                  sx={{ borderRadius: '10px !important', px: 4 }}
                  variant='contained'
                  onClick={() => console.log('hi')}
                >
                  Next
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
      <Modal
        open={templateModalOpen}
        onClose={() => setTemplateModalOpen(false)}
      >
        <TemplateModal
          onClose={() => setTemplateModalOpen(false)}
        />
      </Modal>
    </>
  );
};
