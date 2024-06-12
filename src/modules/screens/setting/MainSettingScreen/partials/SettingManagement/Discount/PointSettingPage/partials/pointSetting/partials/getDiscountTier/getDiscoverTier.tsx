import { useAtom } from 'jotai';
import { IDiscountPoint } from 'types/Setting/Discount/PointSetting';

import { Body2, InputText } from '@flyksoft/design/components';
import { Box, ButtonBase, Grid } from '@flyksoft/design/components/importer';
import { AddSquare, DeleteSvg } from '@flyksoft/icons/svg';
import { ClickText } from '@flyksoft/modules/Components/ClickText';

import { pointSettingAtom } from '../../pointSetting';
export const GetDiscoverTier = () => {
  const [pointsSettingInfo, setPointSettingInfo] = useAtom(pointSettingAtom);

  const handlePointsChange = (value: number, discID: string) => {
    setPointSettingInfo((prevState) => {
      return {
        ...prevState,
        discounts: prevState.discounts.map((disc) => {
          if (disc.id === discID) {
            return {
              ...disc,
              points: value,
            };
          } else return disc;
        }),
      };
    });
  };

  const handleDiscountChange = (value: number, discID: string) => {
    setPointSettingInfo((prevState) => {
      return {
        ...prevState,
        discounts: prevState.discounts.map((disc) => {
          if (disc.id === discID) {
            return {
              ...disc,
              discount: value,
            };
          } else return disc;
        }),
      };
    });
  };

  const handleAddDiscountToPoint = () => {
    setPointSettingInfo((prevState) => {
      return {
        ...prevState,
        discounts: [
          ...prevState.discounts,
          {
            discount: 0,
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
        discounts: prevState.discounts.filter((disc) => disc.id !== id),
      };
    });
  };

  return (
    <Grid container mb={2} justifyContent={'flex-start'}>
      {pointsSettingInfo.discounts.map((disc: IDiscountPoint) => {
        return (
          <Grid container ml={8} mt={4}>
            <Grid lg={5} item mr={2}>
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
                value={disc.points}
                type='number'
                onChange={(e) =>
                  handlePointsChange(parseInt(e.target.value), disc.id)
                }
              />
            </Grid>
            <Grid lg={5} item>
              <Body2 mb={2} fontWeight={500} fontSize={13}>
                Discount
              </Body2>
              <InputText
                placeholder='e.g. 10%'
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
                value={disc.discount}
                type='number'
                onChange={(e) => {
                  console.log('e.target.value: ', e.target.value);
                  handleDiscountChange(parseInt(e.target.value), disc.id);
                }}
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
                <ButtonBase onClick={() => handleDeleteTier(disc.id)}>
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
          onClick={() => handleAddDiscountToPoint()}
        />
      </Box>
    </Grid>
  );
};
