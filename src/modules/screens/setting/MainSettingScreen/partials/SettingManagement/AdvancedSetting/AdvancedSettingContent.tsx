import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
    Box,
    FormControlLabel,
    Grid,
    Switch,
} from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export const AdvancedSettingContent = ({ isSmallScreen }) => {
    const theme = useTheme();
    const [enableOwnerShip, setEnableOwnerShip] = useState(false);
    const [en, setEn] = useState(false);
    const { t } = useTranslation();
    return (
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2}>
            <Grid item mt={4}>
                <Body2 fontWeight={600} fontSize={20}>
                    {t('Advanced Settings')}
                </Body2>
            </Grid>
            <Grid item mt={2}>
                <Body2 fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
                    {t(
                        'Manage advanced settings like customer ownership for booth renter business structures where customer lists are kept separate.'
                    )}
                </Body2>
            </Grid>
            <Grid item>
                <Grid
                    container
                    p={2}
                    lg={8}
                    sx={{
                        borderRadius: (theme: any) => theme.spacing(2.5),
                        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
                        backgroundColor: (theme: any) => theme.palette.background.paper,
                        width: '550px',
                        [theme.breakpoints.down('sm')]: {
                            width: 'auto',
                        },
                    }}
                    direction='column'
                    mt={4}
                    mb={2}
                >
                    <Grid container direction='column'>
                        <Grid item>
                            <Body2 mb={4} fontSize={20} fontWeight={600}>
                                {t('Ownership')}
                            </Body2>
                        </Grid>
                        <Grid item mb={2}>
                            <Body2 fontSize={16} fontWeight={600}>
                                {t('Enable ownership')}
                            </Body2>
                        </Grid>
                        <Body2 fontWeight={500} fontSize={14} sx={{ color: '#808080' }}>
                            {t(
                                'When enabled, a employee can be assigned as the “owner” of customers. This setting allows employees to only have access to their own customers and information and will make it possible to hide other providers’ customer.'
                            )}
                        </Body2>
                        <Box
                            mt={2}
                            sx={{
                                display: 'flex',
                                justifyContent: 'start',
                                flexDirection: 'row',
                            }}
                        >
                            <FormControlLabel
                                sx={{
                                    '& .MuiTypography-root': {
                                        fontSize: '16px',
                                        fontWeight: 500,
                                    },
                                }}
                                control={
                                    <Switch
                                        defaultChecked={true}
                                        sx={{ mr: 2 }}
                                        size='medium'
                                        checked={enableOwnerShip}
                                        onChange={() => setEnableOwnerShip(!enableOwnerShip)}
                                    />
                                }
                                label='Enable ownership'
                            />
                        </Box>
                        {enableOwnerShip ? (
                            <>
                                <Grid item mb={2} mt={4}>
                                    <Body2 fontSize={16} fontWeight={600}>
                                        {t('Online booking ownership assignment')}
                                    </Body2>
                                </Grid>
                                <Body2
                                    fontWeight={500}
                                    fontSize={14}
                                    sx={{ color: '#808080' }}
                                >
                                    {t(
                                        'When enabled, a employee can be assigned as the “owner” of customers. This setting allows employees to only have access to their own customers and information and will make it possible to hide other providers’ customer.'
                                    )}
                                </Body2>
                                <Box
                                    mt={2}
                                    sx={{
                                        display: 'flex',
                                        justifyContent: 'start',
                                        flexDirection: 'row',
                                    }}
                                >
                                    <FormControlLabel
                                        sx={{
                                            '& .MuiTypography-root': {
                                                fontSize: '16px',
                                                fontWeight: 500,
                                            },
                                        }}
                                        control={
                                            <Switch
                                                defaultChecked={true}
                                                sx={{ mr: 2 }}
                                                size='medium'
                                                checked={en}
                                                onChange={() => setEn(!en)}
                                            />
                                        }
                                        label={t('Enable ownership')}
                                    />
                                </Box>
                            </>
                        ) : null}
                    </Grid>
                </Grid>
            </Grid>
        </Grid>
    );
};
