import { Body2 } from '@flyksoft/design/components';
import { Grid } from '@flyksoft/design/components/importer';
import { AddSquare } from '@flyksoft/icons/svg';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { ROUTES } from '@flyksoft/routes/router';
import { useAllGiftCardsPromotion } from 'apis/settings/promotions/useGiftCardsPromotion';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { Promotion } from './partials/promotion/promotion';

const GiftCardsPromotion = () => {
  const { t } = useTranslation();
  const [allpromoteQuery, setAllpromoteQuery] = useState<{
    page: number;
    itemCount: number;
  }>({ page: 1, itemCount: 45 });
  const navigate = useNavigate();
  const {
    data,
    refetch: refetchList,
    isLoading,
  } = useAllGiftCardsPromotion(allpromoteQuery);

 

  if (isLoading) {
    return <Loading />;
  }
  return (
    <>
      <Grid container px={3} pb={40} direction={'column'}>
        <Grid item>
          <Body2 mt={4} fontSize={20} fontWeight={600}>
            {t('Promotions')}
          </Body2>
        </Grid>
        <Grid item mt={2}>
          <Body2
            sx={{
              color: '#808080',
            }}
          >
            {t(
              'A promotion allows customers to purchase a gift card for a set amount.'
            )}
          </Body2>
        </Grid>
        {data && <Promotion data={data.results} refetchList={refetchList} />}

        <Grid item mt={2}>
          <ClickText
            ClickIcon={<AddSquare style={{ width: '20px', height: '20px' }} />}
            text={t('Add a promotion')}
            onClick={() =>
              navigate(
                ROUTES.SETTING_GIFT_CARD_SCREEN_NEW_GIFT_PROMOTION.main.href
              )
            }
          />
        </Grid>
      </Grid>
    </>
  );
};

export default GiftCardsPromotion;