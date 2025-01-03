import { Body2, InputText } from '@flyksoft/design/components';
import { Box, ButtonBase, Grid } from '@flyksoft/design/components/importer';
import { AddSquare, DeleteSvg } from '@flyksoft/icons/svg';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import { useAtom } from 'jotai';
import { ILoyaltyPoint } from 'types/Setting/Discount/PointSetting';
import { pointSettingAtom } from '../pointSetting';

export const GetLoyaltyTier = () => {
  const [pointsSettingInfo, setPointSettingInfo] = useAtom(pointSettingAtom);

  const handlePointsChange = (value: number, loyalID: string) => {
    setPointSettingInfo((prevState) => {
      return {
        ...prevState,
        loyaltyAccordingToBillAmounts: prevState.loyaltyAccordingToBillAmounts.map((loyal) => {
          if (loyal.id === loyalID) {
            return {
              ...loyal,
              points: value,
            };
          } else return loyal;
        }),
      };
    });
  };

  const handleBillAmountChange = (value: number, loyalID: string) => {
    setPointSettingInfo((prevState) => {
      return {
        ...prevState,
        loyaltyAccordingToBillAmounts: prevState.loyaltyAccordingToBillAmounts.map((loyal) => {
          if (loyal.id === loyalID) {
            return {
              ...loyal,
              billAmount: value,
            };
          } else return loyal;
        }),
      };
    });
  };

  const handleAddLoyaltyToPoint = () => {
    setPointSettingInfo((prevState) => {
      return {
        ...prevState,
        loyaltyAccordingToBillAmounts: [
          ...prevState.loyaltyAccordingToBillAmounts,
          {
            billAmount: 0,
            points: 0,
            id: Math.floor(Math.random() * 1000000).toString(),
          },
        ],
      };
    });
  };

  const handleDeleteTier = (id: string) => {
    setPointSettingInfo((prevState) => {
      return {
        ...prevState,
        loyaltyAccordingToBillAmounts: prevState.loyaltyAccordingToBillAmounts.filter((disc) => disc.id !== id),
      };
    });
  };

  return (
    <Grid container mb={2} justifyContent={'flex-start'}>
      {pointsSettingInfo.loyaltyAccordingToBillAmounts.map((loyal: ILoyaltyPoint) => {
        return (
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
                value={loyal.billAmount}
                type='number'
                onChange={(e) => {
                  handleBillAmountChange(parseInt(e.target.value), loyal.id);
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
                value={loyal.points}
                type='number'
                onChange={(e) =>
                  handlePointsChange(parseInt(e.target.value), loyal.id)
                }
              />
            </Grid>

            <Grid
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
              }}
              lg={1}
            >
              <Body2 mb={2} fontWeight={500} fontSize={13}>
                &nbsp;
              </Body2>
              <Box>
                <ButtonBase onClick={() => handleDeleteTier(loyal.id)}>
                  <DeleteSvg width={'80'} height={'80'} />
                </ButtonBase>
              </Box>
            </Grid>
          </Grid>
        );
      })}
      <Box ml={8} mt={3}>
        <ClickText
          ClickIcon={<AddSquare />}
          text='Add tier'
          onClick={() => handleAddLoyaltyToPoint()}
        />
      </Box>
    </Grid>
  );
};
