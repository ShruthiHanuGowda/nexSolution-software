import {
  Body2,
  Box,
  Button,
  InputText,
  MenuItem,
  Select,
} from '@flyksoft/design/components';
import { Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { useState } from 'react';

const FormTemplatePreview = (props: any) => {
  const theme = useTheme();
  const [form, setForm] = useState({
    name: "",
    lastname: "",
    email: "",
    phoneNumber: "",
    birthdayDateMonth: 'Month',
    birthdayDateDay: '',
    birthdayDateYear: '',
    test3: 'please select'
  })
  return (
    <Grid container lg={10} sx={{ width: '100%' }}>
      <Grid
        item
        p={2}
        lg={11}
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
      >
        <Grid container justifyContent='space-between' alignItems='center'>
          <Body2 fontWeight={600} fontSize={20} py={2}>
            Survey
          </Body2>
        </Grid>
        <Grid container justifyContent='space-between' mt={3}>
          <Grid item lg={5}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
                fontSize: 13,
              }}
              mb={1}
            >
              First Name
            </Body2>
            <InputText
              value={form.name}
              // onChange={(e) => setForm({})}
              size='small'
              placeholder='Enter first name'
            />
          </Grid>
          <Grid item lg={5}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
                fontSize: 13,
              }}
              mb={1}
            >
              Last Name
            </Body2>
            <InputText
              value={form.lastname}
              // onChange={(e) => setForm({})}
              size='small'
              placeholder='Enter first name'
            />
          </Grid>
        </Grid>
        <Grid mt={3} item>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
              fontSize: 13,
            }}
            mb={1}
          >
            Email
          </Body2>
          <InputText
            value={form.name}
            // onChange={(e) => setForm({})}
            size='small'
            placeholder='Enter your email address'
          />
        </Grid>
        <Grid mt={2} item>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
              fontSize: 13,
            }}
            mb={1}
          >
            Phone Number
          </Body2>
          <InputText
            value={form.name}
            // onChange={(e) => setForm({})}
            size='small'
            placeholder='Enter your phone number'
          />
        </Grid>
        <Grid container justifyContent="space-between" mt={3}>
          <Grid item lg={3.5}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
                fontSize: 13,
              }}
              mb={1}
            >
              Birthday
            </Body2>
            <Select
              value={form.birthdayDateMonth}
              // onChange={(value) => {
              //   setForm({})
              // }}
              defaultValue='Month'
              fullWidth
              name='duration'
            >
              {[
                { value: 15, lable: 'Jan' },
                { value: 30, lable: 'Feb' },
                { value: 45, lable: 'Jun' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid item lg={3.5}>
            <Box mb={1}>
              &nbsp;
            </Box>
            <InputText
              value={form.name}
              // onChange={(e) => setForm({})}
              size='small'
              placeholder='Day'
            />
          </Grid>
          <Grid item lg={3.5}>
            <Box mb={1}>
              &nbsp;
            </Box>
            <InputText
              value={form.name}
              // onChange={(e) => setForm({})}
              size='small'
              placeholder='Year'
            />
          </Grid>
        </Grid>
        <Grid item mt={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
              fontSize: 13,
            }}
            mb={1}
          >
            Test
          </Body2>
          <InputText
            value={form.name}
            // onChange={(e) => setForm({})}
            size='small'
            placeholder='Text1'
          />
        </Grid>
        <Grid item mt={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
              fontSize: 13,
            }}
            mb={1}
          >
            Test2
          </Body2>
          <InputText
            value={form.name}
            // onChange={(e) => setForm({})}
            size='small'
            placeholder='Text1'
          />
        </Grid>
        <Grid item mt={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
              fontSize: 13,
            }}
            mb={1}
          >
            Test3
          </Body2>
          <Select
            value={form.test3}
            // onChange={(value) => {
            //   setForm({})
            // }}
            defaultValue='test3'
            fullWidth
            name='duration'
          >
            {[
              { value: 15, lable: 'test1' },
              { value: 30, lable: 'test2' },
              { value: 45, lable: 'test3' },
            ].map((i) => (
              <MenuItem value={i.value}>{i.lable}</MenuItem>
            ))}
          </Select>
        </Grid>
        <Grid item mt={3}>
          <Button
            sx={{ borderRadius: '10px !important', px: 4, width: '100%' }}
            variant='contained'
            onClick={() => { }}
          >
            Submit
          </Button>
        </Grid>
      </Grid>
    </Grid>
  );
};
export default FormTemplatePreview;
