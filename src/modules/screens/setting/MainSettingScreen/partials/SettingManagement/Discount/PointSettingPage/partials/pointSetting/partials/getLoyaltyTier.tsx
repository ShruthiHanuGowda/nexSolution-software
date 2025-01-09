import { Body2, InputText } from '@flyksoft/design/components';
import { Grid } from '@flyksoft/design/components/importer';
import { useAtom } from 'jotai';
import { pointSettingAtom } from '../pointSetting';

export const GetLoyaltyTier = () => {
  const [pointsSettingInfo, setPointSettingInfo] = useAtom(pointSettingAtom);

  const handlePointsChange = (value: number) => {
    setPointSettingInfo((prevState) => {
      return {
        ...prevState,
        loyaltyAccordingToBillAmounts: { ...prevState.loyaltyAccordingToBillAmounts, points: value }
      };
    });
  };

  const handleBillAmountChange = (value: number) => {
    setPointSettingInfo((prevState) => {
      return {
        ...prevState,
        loyaltyAccordingToBillAmounts: { ...prevState.loyaltyAccordingToBillAmounts, billAmount: value }
      };
    });
  };

  return (
    <Grid container mb={2} justifyContent={'flex-start'}>
      <Grid container ml={8} mt={4}>
        <Grid lg={5} item mr={2}>
          <Body2 mb={2} fontWeight={500} fontSize={13}>
            Total Bill
          </Body2>
          <InputText
            placeholder='AED 400'

            sx={{
              width: '100%',
              '& .MuiInputBase-root': {
                backgroundColor: (theme) => theme.palette.background.paper,
                boxShadow: (theme) => theme.shadows[11],
                '& input ': {
                  padding: '8px 16px',
                },
              },
            }}
            value={pointsSettingInfo.loyaltyAccordingToBillAmounts?.billAmount}
            type='number'
            onChange={(e) => {
              handleBillAmountChange(parseInt(e.target.value));
            }}
          />
        </Grid>
        <Grid lg={5} item >
          <Body2 mb={2} fontWeight={500} fontSize={13}>
            Points
          </Body2>
          <InputText
            placeholder='e.g 100'
            sx={{
              width: '100%',
              '& .MuiInputBase-root': {
                backgroundColor: (theme) => theme.palette.background.paper,
                boxShadow: (theme) => theme.shadows[11],
                '& input ': {
                  padding: '8px 16px',
                },
              },
            }}
            value={pointsSettingInfo.loyaltyAccordingToBillAmounts?.points}
            type='number'
            onChange={(e) =>
              handlePointsChange(parseInt(e.target.value))
            }
          />
        </Grid>


      </Grid>
    </Grid>
  );
};
