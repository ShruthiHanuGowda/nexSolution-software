import { Body1, Body2, Box, ButtonBase } from '@flyksoft/design/components';
import { EditSvg } from '@flyksoft/icons/svg';

interface Card {
  cardNumber: string;
  date: string;
  id: string;
  name: string;
  type: string;
}
export const GiftCardBox = ({ card }: Card) => {
  const date = new Date(card?.purchaseDate);
  const purchaseDate = date.toLocaleString();
  return (
    <Box sx={{ pb: 2 }}>
      {/* <Subtitle2 sx={{ fontSize: { lg: 20, xs: 14 } }}>Gift Cards</Subtitle2> */}

      <Box
        sx={{
          mt: { lg: 3, xs: 2 },
          backgroundColor: (theme) => theme.palette.background.paper,
          py: 2,
          px: { lg: 4, xs: 2 },
          display: 'grid',
          gap: { lg: 3, xs: 2 },
          borderRadius: (theme) => theme.spacing(1.3),
          boxShadow: (theme) => theme.shadows[15],
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Body1
            sx={{
              color: (theme) => theme.palette.text.primary,
              fontWeight: 600,
              fontSize: { lg: 16, xs: 12 },
            }}
          >
            Gift Card #123
          </Body1>
          <ButtonBase>
            <EditSvg />
          </ButtonBase>
        </Box>

        <Box sx={{ display: 'flex', gap: { lg: 9, xs: 6.5 } }}>
          <Box sx={{ display: 'grid', gap: { lg: 2, xs: 1 } }}>
            <Body2
              sx={{
                fontSize: { lg: 14, xs: 10 },
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              Balance
            </Body2>
            <Body2
              sx={{
                fontSize: { lg: 16, xs: 12 },
                color: (theme) => theme.palette.text.primary,
                fontWeight: 600,
              }}
            >
              {card?.balance}
            </Body2>
          </Box>
          <Box sx={{ display: 'grid', gap: { lg: 2, xs: 1 } }}>
            <Body2
              sx={{
                fontSize: { lg: 14, xs: 10 },
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              Purchase date
            </Body2>
            <Body2
              sx={{
                fontSize: { lg: 16, xs: 12 },
                color: (theme) => theme.palette.text.primary,
                fontWeight: 600,
              }}
            >
              {purchaseDate}
            </Body2>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
