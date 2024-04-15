import { Body2 } from '@flyksoft/design/components';
import {
  Grid,
} from '@flyksoft/design/components/importer';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import { AddSquare } from '@flyksoft/icons/svg';
import { useNavigate } from 'react-router';
import { ROUTES } from '@flyksoft/routes/router';
import { Promotion } from './partials/promotion/promotion';
export const GiftCardsPromotion = () => {
  const navigate = useNavigate();
  return (
    <>
      <Grid
        container
        px={3}
        pb={40}
        direction={"column"}
      >
        <Grid item>
          <Body2 mt={4} fontSize={20} fontWeight={600}>
            Promotions
          </Body2>
        </Grid>
        <Grid item mt={2}>
          <Body2 sx={{
            color: '#808080'
          }}>
            A promotion allows customers to purchase a gift card for a set amount.
          </Body2>
        </Grid>
        <Grid item>
          <Promotion />
        </Grid>
        <Grid item mt={2}>
          <ClickText
            ClickIcon={<AddSquare style={{ width: '20px', height: '20px' }} />}
            text='Add a promotion'
            onClick={() => navigate(ROUTES.SETTING_GIFT_CARD_SCREEN_NEW_GIFT_PROMOTION.main.href)}
          />
        </Grid>
      </Grid>
    </>
  );
};
