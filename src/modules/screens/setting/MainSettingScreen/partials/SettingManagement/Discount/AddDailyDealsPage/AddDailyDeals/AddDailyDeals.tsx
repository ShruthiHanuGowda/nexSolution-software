import { useState } from 'react'
import { Grid, Box } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components';
import { useTheme } from '@mui/system';
import {
  InputText,
  Select,
  MenuItem,
  Button,
} from '@flyksoft/design/components';
import { SwitchWithSubtitle } from '@flyksoft/modules/Components/SwitchWithSubtitle/SwitchWithSubtitle';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import { UploadSvg } from '@flyksoft/icons/svg';
import { DocumentUpload } from '@flyksoft/icons/svg';
import { useNavigate } from 'react-router';
import { ROUTES } from '@flyksoft/routes/router';


export const AddDailyDeals = () => {
  const theme = useTheme();
  const [discountInfo, setDiscountInfo] = useState({
    hasExpiaryDate: false,
    createPromotionalCode: false,
    limitUse: false,
    minimumPurchase: false,
    accessLevel: false,
  });
  const navigate = useNavigate();
  return (
    <Grid
      container
      p={2}
      lg={8}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '700px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
      }}
      direction='column'
      mt={4}
      mb={20}
      ml={3}
    >
      <Grid item justifyContent='space-between' alignItems='center'>
        <Body2 mb={3} fontWeight={600} fontSize={20}>
          New Daily Deals
        </Body2>
      </Grid>
      <Grid item>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
          }}
          fontWeight={500}
          fontSize={13}
          mb={1}
        >
          Daily Deal Name
        </Body2>
        <InputText
          onChange={(e) => console.log(e.target.value)}
          size='small'
          placeholder='Enter daily deal name'
        />
      </Grid>
      <Grid item mt={2}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
          }}
          fontWeight={500}
          fontSize={13}
          mb={1}
        >
          Description
        </Body2>
        <InputText
          onChange={(e) => console.log(e.target.value)}
          size='small'
          placeholder='Enter the description'
        />
      </Grid>
      <Grid mt={2} container justifyContent={"space-between"} direction={"row"}>
        <Grid item lg={5.5}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            Start Date
          </Body2>
          <InputText
            onChange={(e) => console.log(e.target.value)}
            size='small'
            placeholder='2/13/2024'
          />
        </Grid>
        <Grid item lg={3}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            StartTime
          </Body2>
          <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
            <InputText
              sx={{ width: '4rem' }}
              onChange={(e) => console.log(e.target.value)}
              size='small'
              placeholder='08'
            />
            <Body2 fontSize={18} sx={{ padding: '0rem', margin: '0rem .5erm' }}> : </Body2>
            <InputText
              sx={{ width: '4rem' }}
              onChange={(e) => console.log(e.target.value)}
              size='small'
              placeholder='00'
            />
          </Box>

        </Grid>
        <Grid item lg={3}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            &nbsp;
          </Body2>
          <Select
            onChange={(value) => {
              console.log(value);
            }}
            defaultValue='AM'
            fullWidth
          >
            {[
              { value: 'AM', lable: 'AM' },
              { value: 'PM', lable: 'PM' },
            ].map((i) => (
              <MenuItem value={i.value}>{i.lable}</MenuItem>
            ))}
          </Select>
        </Grid>
      </Grid>
      <Grid item mt={3} lg={12}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          Branch
        </Body2>
        <Select
          onChange={(value) => {
            console.log(value);
          }}
          defaultValue='Beautiful Minds Salon'
          fullWidth
        >
          {[
            { value: 'Beautiful Minds Salon', lable: 'Beautiful Minds Salon' },
            { value: 'Beautiful Minds Salon2', lable: 'Beautiful Minds Salon2' },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
      </Grid>
      <Grid item mt={4}>
        <SwitchWithSubtitle
          checked={discountInfo.hasExpiaryDate}
          onChange={() => setDiscountInfo({ ...discountInfo, hasExpiaryDate: !discountInfo.hasExpiaryDate })}
          label="Discount has an expiry date"
          subtitle='Give this discount an end date and time'
        />
        {
          discountInfo.hasExpiaryDate &&
          <Grid mt={2} container justifyContent={"end"} direction={"row"}>
            <Grid mr={.5} item lg={4.5}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={1}
              >
                Start Date
              </Body2>
              <InputText
                onChange={(e) => console.log(e.target.value)}
                size='small'
                placeholder='2/13/2024'
              />
            </Grid>
            <Grid item mr={.5} lg={3}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={1}
              >
                StartTime
              </Body2>
              <InputText
                onChange={(e) => console.log(e.target.value)}
                size='small'
                placeholder='08:00'
              />
            </Grid>
            <Grid item lg={3}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={1}
              >
                &nbsp;
              </Body2>
              <Select
                onChange={(value) => {
                  console.log(value);
                }}
                defaultValue='AM'
                fullWidth
              >
                {[
                  { value: 'AM', lable: 'AM' },
                  { value: 'PM', lable: 'PM' },
                ].map((i) => (
                  <MenuItem value={i.value}>{i.lable}</MenuItem>
                ))}
              </Select>
            </Grid>
          </Grid>
        }
      </Grid>
      <Grid item mt={2}>
        <SwitchWithSubtitle
          checked={discountInfo.createPromotionalCode}
          onChange={() => setDiscountInfo({ ...discountInfo, createPromotionalCode: !discountInfo.createPromotionalCode })}
          label="Create Promotional Code for Online Shopping Cart"
          subtitle='Make this discount available in your online store'
        />
        {
          discountInfo.createPromotionalCode &&
          <Grid ml={8} mt={2} item lg={3}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Promo Code
            </Body2>
            <InputText
              onChange={(e) => console.log(e.target.value)}
              size='small'
              placeholder=''
            />
          </Grid>
        }
      </Grid>
      <Grid item mt={2}>
        <SwitchWithSubtitle
          checked={discountInfo.limitUse}
          onChange={() => setDiscountInfo({ ...discountInfo, limitUse: !discountInfo.limitUse })}
          label="Limit Total No. of Uses"
          subtitle='See the total amount of times this discount can be used.'
        />
        {
          discountInfo.limitUse &&
          <Grid ml={8} mt={2} item lg={3}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Total no. of Uses
            </Body2>
            <InputText
              onChange={(e) => console.log(e.target.value)}
              size='small'
              placeholder=''
            />
          </Grid>
        }
      </Grid>
      <Grid item mt={2}>
        <SwitchWithSubtitle
          checked={discountInfo.minimumPurchase}
          onChange={() => setDiscountInfo({ ...discountInfo, minimumPurchase: !discountInfo.minimumPurchase })}
          label="Minimum Purchase Amount"
          subtitle='Set the minimum purchase amount a customer must spen to qualify for this discount.'
        />
        {
          discountInfo.minimumPurchase &&
          <Grid ml={8} mt={2} item lg={3}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Total no. of Uses
            </Body2>
            <InputText
              onChange={(e) => console.log(e.target.value)}
              size='small'
              placeholder=''
            />
          </Grid>
        }
      </Grid>
      <Grid item mt={2}>
        <SwitchWithSubtitle
          checked={discountInfo.accessLevel}
          onChange={() => setDiscountInfo({ ...discountInfo, accessLevel: !discountInfo.accessLevel })}
          label="Access Level Required to Offer Discount (In-house Only)"
          subtitle='Select the access levels that can offer this discount at checkout.'
        />
        {
          discountInfo.accessLevel &&
          <Grid ml={8} mt={2} item lg={3}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Access Level Required
            </Body2>
            <Select
              onChange={(value) => {
                console.log(value);
              }}
              defaultValue='All select'
              fullWidth
            >
              {[
                { value: 'All select', lable: 'All select' },
                { value: 'All select2', lable: 'All select2' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
        }
      </Grid>
      <Grid mt={3}>
        <ClickText
          ClickIcon={<DocumentUpload fill="#5546A0" />}
          onClick={() => { }}
          text={'Upload image'}
        />
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => console.log(false)}>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
          onClick={() => navigate(ROUTES.SETTING_DAILY_DEALS_ADD_TABLE.main.href)}
        >
          Next
        </Button>
      </Box>
    </Grid>
  )
}