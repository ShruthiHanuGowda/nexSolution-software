import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { EditBusinessDetails } from './partials';
import { Details } from './partials/Details';

export const BusinessDetailsContent = ({ isSmallScreen }) => {
    const [editMode, setEditMode] = useState(false);
    const { t } = useTranslation();

    return (
        <>
            <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2} sx={{ overflow: 'scroll', height: 'calc(100vh - 135px)' }}>
                {!isSmallScreen && (<Grid item mt={4}>
                    <Body2 fontWeight={600} fontSize={20}>
                        {t('Business Details')}
                    </Body2>
                </Grid>)}
                <Grid item mt={2}>
                    <Body2 fontSize={isSmallScreen ? 13 : 16} fontWeight={600} sx={{ color: '#808080' }}>
                        {t('Edit business name, website, country, and currency.')}
                    </Body2>
                </Grid>
                {!editMode ? (
                    <Details setEditMode={setEditMode} isSmallScreen={isSmallScreen} />
                ) : (
                    <EditBusinessDetails setEditMode={setEditMode} />
                )}
            </Grid >
        </>
    );
};
