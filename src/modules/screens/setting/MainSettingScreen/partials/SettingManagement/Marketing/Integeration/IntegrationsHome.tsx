import useMediaQuery from '@mui/material/useMediaQuery';
import { useNavigate } from 'react-router-dom';
import { MarketingSidebar } from '../MarketingSidebar/MarketingSidebar';

// Import Material Icons
import { AnalyticsSvg } from '@flyksoft/icons/svg/common/AnalyticsSvg';
import { GoogleSvg } from '@flyksoft/icons/svg/common/GoogleSvg';
import { InstaSvg } from '@flyksoft/icons/svg/common/InstaSvg';
import { MetaIcon } from '@flyksoft/icons/svg/common/MetaIcon';
import { Box, Grid, Link, Typography } from '@mui/material';

const integrationBoxes = [
    {
        icon: GoogleSvg,
        title: 'Google Reserve',
        description: 'Capture online bookings directly from Google Search, Google Maps and more with our Google integration.'
    },
    {
        icon: InstaSvg,
        title: 'Facebook and Instagram bookings',
        description: 'Add online booking to your social media pages.'
    },
    {
        icon: MetaIcon,
        title: 'Meta Pixel Ads',
        description: 'Use your Facebook Ads Pixel to track events, and create audiences based on their activities.'
    },
    {
        icon: AnalyticsSvg,
        title: 'Google Analytics',
        link: '/en/setting/marketing/integrations/google-analytics',
        description: 'Send events about certain actions to Google Analytics, and create goals based on events to track conversions.'
    }
];

const IntegrationsHome = () => {
    const matches = useMediaQuery('(min-width:900px)');
    const navigate = useNavigate();

    return (
        <Grid
            container
            sx={{
                border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
                borderRadius: (theme: any) => theme.spacing(3.125), // 25px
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
                <Box
                    sx={{
                        mt: 2,
                        height: "40rem",
                        overflowY: 'auto',
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 3,
                    }}
                >
                    {integrationBoxes.map((box, index) => (
                        <Link sx={{ textDecoration: 'none' }} onClick={() => navigate(box.link)}>
                            <Box
                                key={index}
                                sx={{
                                    width: '276.32px',
                                    height: '234.55px',
                                    borderRadius: '25px',
                                    boxShadow: '0px 0px 20px 0px #80808014',
                                    backgroundColor: '#FCFCFC',
                                    padding: '24px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    cursor: 'pointer', // Add pointer cursor on hover
                                    transition: 'box-shadow 0.3s ease', // Optional: smooth transition for hover effect
                                    '&:hover': {
                                        boxShadow: '0px 0px 25px 0px #80808030', // Optional: enhance hover effect
                                    },
                                }}
                            >
                                <box.icon sx={{ width: 64, height: 64, color: '#101010' }} />
                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontSize: '20px',
                                        fontWeight: 500,
                                        color: '#101010',
                                        mt: 2,
                                        textAlign: 'center',
                                    }}
                                >
                                    {box.title}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    sx={{
                                        fontSize: '14px',
                                        fontWeight: 500,
                                        color: '#808080',
                                        height: '19px',
                                        mt: 1,
                                        textAlign: 'center',
                                    }}
                                >
                                    {box.description}
                                </Typography>
                            </Box>
                        </Link>

                    ))}
                </Box>
            </Grid>
        </Grid>
    );
};
export default IntegrationsHome;