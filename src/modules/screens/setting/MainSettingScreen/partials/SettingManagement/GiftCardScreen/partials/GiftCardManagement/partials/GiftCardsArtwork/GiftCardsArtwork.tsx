import { Body2 } from '@flyksoft/design/components';
import {
  Grid,
} from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import { UploadSvg } from '@flyksoft/icons/svg';
import GiftCardImage from '../../../../../../../../../../../../public/giftcard1.jpg'

export const GiftCardsArtwork = () => {
  const theme = useTheme();

  return (
    <>
      <Grid
        container
        px={3}
        pb={0}
        direction={"column"}
      >
        <Grid item>
          <Body2 mt={4} fontSize={20} fontWeight={600} >
            Artwork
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
                Selected Artwork
              </Body2>
            </Grid>
            <Grid>
              <Body2 fontWeight={500} sx={{ color: '#808080' }} fontSize={15} mt={3}>
                Select a design that is shown on the online sales page and included in the
                email message for the digital gift card.
              </Body2>
            </Grid>
            <Grid container my={3} gap={2}>
              <Grid item>
                <img
                  src={GiftCardImage}
                  style={{
                    width: '250px',
                    height: '150px',
                  }}
                />
              </Grid>
              <Grid item>
                <img
                  src={GiftCardImage}
                  style={{
                    width: '250px',
                    height: '150px',
                  }}
                />
              </Grid>
              <Grid item>
                <img
                  src={GiftCardImage}
                  style={{
                    width: '250px',
                    height: '150px',
                  }}
                />
              </Grid>
              <Grid item>
                <img
                  src={GiftCardImage}
                  style={{
                    width: '250px',
                    height: '150px',
                  }}
                />
              </Grid>
            </Grid>
            <Grid item>
              <ClickText
                ClickIcon={<UploadSvg />}
                onClick={() => console.log()}
                text="Upload your own design"
              />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
