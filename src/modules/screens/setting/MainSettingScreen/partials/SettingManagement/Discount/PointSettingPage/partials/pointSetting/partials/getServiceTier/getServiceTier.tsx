import {
  Body2,
  InputText,
  MenuItem,
  Select
} from '@flyksoft/design/components';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { AddSquare } from '@flyksoft/icons/svg';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import { MenuMultipleChoiceGrouped } from '@flyksoft/modules/Components/MenuMultipleChoiceGrouped/MenuMultipleChoiceGrouped';
import { useGetServicesQuery } from 'apis';
import { useRef, useState } from 'react';
import { ITier } from 'types/Setting/Discount/PointSetting';
import { IOption } from 'types/menuGroupTypes';

export const GetServiceTier = () => {
  const [tiers, setTiers] = useState<ITier[]>([{ id: 1 }]);
  const [service, setService] = useState<string>('');
  const [withServiceSelected, setWithServiceSelected] = useState<IOption[]>([]);
  const boxRef = useRef(null);
  const { data: Services, isLoading: getServicesLoading } =
    useGetServicesQuery();

  const onSubmit = (values, actions) => {
    console.log('on submit');
  }



  console.log('service: ', service);
  const handleServiceChange = (value: IOption, tierID: number) => {
    setWithServiceSelected([value]);
    setService(value.name);
    setTiers((prevState) => {
      return prevState.map((tier) => {
        if (tier.id === tierID) {
          return {
            ...tier,
            service: value,
          }
        } else return tier
      })
    })
  };

  const handleOpenTierMenue = (value: string, tierID: number) => {
    console.log('valueee: ', value)
    setService(value)
    setTiers((prevState) => {
      return prevState.map((tier) => {
        if (tier.id === tierID) {
          return {
            ...tier,
            menue: true,
          }
        } else return tier
      })
    })
  }

  const handleCloseTierMenue = (tierID: number) => {
    setService('');
    setTiers((prevState) => {
      return prevState.map((tier) => {
        if (tier.id === tierID) {
          return {
            ...tier,
            menue: false,
          }
        } else return tier
      })
    })
  }

  const handlePointsChange = (value: number, tierID: number) => {
    setTiers((prevState) => {
      return prevState.map((tier) => {
        if (tier.id === tierID) {
          return {
            ...tier,
            points: value
          }
        } else return tier
      })
    })
  }

  console.log('withServiceSelected: ', withServiceSelected);
  console.log('tiers: ', tiers);


  return (
    <Grid container mb={2} justifyContent={"flex-start"}>
      {
        tiers.map((tier) => {
          return (
            <Grid container ml={8} mt={4}>
              <Grid lg={2} item mr={2} >
                <Body2 fontWeight={500} fontSize={13}>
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
                  type='number'
                  onChange={(e) => handlePointsChange(parseInt(e.target.value), tier.id)}
                />
              </Grid>
              <Grid lg={8} item ref={boxRef}>
                <Body2 fontWeight={500} fontSize={13}>
                  Service
                </Body2>
                <Select
                  onChange={(value) => {
                    console.log('vvvvva: ', value);
                    handleOpenTierMenue(value, tier.id)
                  }}
                  value={tier?.service?.name || 'Select service'}
                  defaultValue={tier?.service?.name}
                  fullWidth
                >
                  {[
                    { value: 'Select service', lable: 'Select service' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
                  ))}
                </Select>
                {tier.menue &&
                  <Box mt={-8}>
                    <MenuMultipleChoiceGrouped
                      id='menu multipel addpackage section'
                      handleClose={() => handleCloseTierMenue(tier.id)}
                      boxRef={boxRef}
                      handleChange={(val: IOption) =>
                        handleServiceChange(val, tier.id)
                      }
                      selected={[{ ...tier?.service }]}
                      options={Services?.results}
                    />
                  </Box>
                }
              </Grid>
            </Grid>
          )
        })
      }
      <Box ml={8} mt={3}>
        <ClickText
          ClickIcon={<AddSquare />}
          text='Add tier'
          onClick={() => setTiers([...tiers, { id: tiers.length + 1 }])}
        />
      </Box>
    </Grid >
  )
} 