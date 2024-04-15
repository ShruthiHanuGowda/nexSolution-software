import { useState, useRef, useEffect } from 'react'
import { Grid, Box } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useTheme } from '@mui/system';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Switch } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { Select, MenuItem, Button } from '@flyksoft/design/components';
import { UploadFile } from '@flyksoft/icons/svg/common/UploadFile';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { ImageFile } from '@flyksoft/modules/Components/ImageFile';

export const Page = () => {
  const theme = useTheme();
  const [bookingOne, setBookingOne] = useState<boolean>(false);
  const [imageURLs, setImageURLs] = useState<string[]>([]);
  const [images, setImages] = useState<File[]>([]);
  const hiddenFileInput = useRef(null);

  useEffect(() => {
    if (images.length < 1) return;
    const newImageUrls: any[] = [];
    images.forEach((image) => newImageUrls.push(URL.createObjectURL(image)));
    setImageURLs(newImageUrls);
  }, [images]);

  const handleClick = (event) => {
    hiddenFileInput.current.click();
  };
  function onImageChange(e: any) {
    setImages([...images, ...e.target.files]);
  }

  const handlePictureDelete = (link: string) => {
    let newImagesUrls: any[] = [];
    newImagesUrls = imageURLs.filter((image) => {
      return image !== link;
    });
    setImageURLs(newImagesUrls);
  };

  return (
    <>
      <Grid
        container
        p={2}
        mb={5}
        lg={11}
        sx={{
          borderRadius: (theme: any) => theme.spacing(2.5),
          border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          backgroundColor: (theme: any) => theme.palette.background.paper,
          width: 'auto',
          [theme.breakpoints.down('sm')]: {
            width: 'auto',
          },
        }}
        direction='column'
        mt={4}
      >
        <Grid item>
          <Body2 mb={2} fontWeight={500} fontSize={13}>
            Header Text
          </Body2>
          <InputText defaultValue={"Enter the header text"} multiline rows={2} onChange={() => console.log('na')} />
        </Grid>
        <Grid item mt={3}>
          <Body2 mb={2} fontWeight={500} fontSize={13}>
            Footer Text
          </Body2>
          <InputText defaultValue={"Enter the footer text"} multiline rows={2} onChange={() => console.log('na')} />
        </Grid>
        <Grid container direction={"row"} mt={4} justifyContent={"space-between"}>
          <Grid item lg={2.5} >
            <Body2 mb={2} fontWeight={500} fontSize={13}>
              Margin right
            </Body2>
            <InputText
              inputProps={{
                style: {
                  padding: '.3rem',
                  height: '30px',
                },
              }}
              defaultValue={"2/13/2024"}
              onChange={() => console.log('na')}
            />
          </Grid>
          <Grid item lg={2.5}>
            <Body2 mb={2} fontWeight={500} fontSize={13}>
              Margin Left
            </Body2>
            <InputText
              inputProps={{
                style: {
                  padding: '.3rem',
                  height: '30px',
                },
              }}
              defaultValue={"2/13/2024"}
              onChange={() => console.log('na')}
            />
          </Grid>
          <Grid item lg={2.5}>
            <Body2 mb={2} fontWeight={500} fontSize={13}>
              Margin Top
            </Body2>
            <InputText
              inputProps={{
                style: {
                  padding: '.3rem',
                  height: '30px',
                },
              }}
              defaultValue={"2/13/2024"}
              onChange={() => console.log('na')}
            />
          </Grid>
          <Grid item lg={2.5}>
            <Body2 mb={2} fontWeight={500} fontSize={13}>
              Margin Bottom
            </Body2>
            <InputText inputProps={{
              style: {
                padding: '.3rem',
                height: '30px',
              },
            }}
              defaultValue={"2/13/2024"}
              onChange={() => console.log('na')}
            />
          </Grid>
        </Grid>
        <Grid container direction={"row"} mt={4} justifyContent={"space-between"}>
          <Grid item lg={2.5} >
            <Body2 mb={2} fontWeight={500} fontSize={13}>
              Date Type
            </Body2>
            <Select
              onChange={(value) => {
                setBookingOne(value);
              }}
              defaultValue='Date'
              fullWidth
            >
              {[
                { value: 'Date', lable: 'Date' },
                { value: 'Date and Time', lable: 'Date and Time' },
                { value: 'Time', lable: 'Time' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid item lg={2.5}>
            <Body2 mb={2} fontWeight={500} fontSize={13}>
              Discount Text
            </Body2>
            <InputText
              inputProps={{
                style: {
                  padding: '.3rem',
                  height: '30px',
                },
              }}
              defaultValue={"2/13/2024"}
              onChange={() => console.log('na')}
            />
          </Grid>
          <Grid item lg={2.5}>
            <Body2 mb={2} fontWeight={500} fontSize={13}>
              Vat Text
            </Body2>
            <InputText
              inputProps={{
                style: {
                  padding: '.3rem',
                  height: '30px',
                },
              }}
              defaultValue={"2/13/2024"}
              onChange={() => console.log('na')}
            />
          </Grid>
          <Grid item lg={2.5}>
            <Body2 mb={2} fontWeight={500} fontSize={13}>
              Change Text
            </Body2>
            <InputText inputProps={{
              style: {
                padding: '.3rem',
                height: '30px',
              },
            }}
              defaultValue={"2/13/2024"}
              onChange={() => console.log('na')}
            />
          </Grid>
        </Grid>
        <Grid container direction={"row"} mt={4} justifyContent={"space-between"}>
          <Grid item lg={5.5} >
            <Body2 mb={2} fontWeight={500} fontSize={13}>
              Subtotal Text
            </Body2>
            <InputText
              inputProps={{
                style: {
                  padding: '.3rem',
                  height: '30px',
                },
              }}
              defaultValue={""}
              onChange={() => console.log('na')}
            />
          </Grid>
          <Grid item lg={5.5}>
            <Body2 mb={2} fontWeight={500} fontSize={13}>
              Grand-total Text
            </Body2>
            <InputText
              inputProps={{
                style: {
                  padding: '.3rem',
                  height: '30px',
                },
              }}
              defaultValue={""}
              onChange={() => console.log('na')}
            />
          </Grid>
        </Grid>
        <Grid mt={4} container direction={"column"}>
          <Grid item>
            <FormControlLabel
              sx={{
                marginTop: ' .5rem',
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 500,
                },
              }}
              control={
                <Switch
                  defaultChecked={true}
                  sx={{ mr: 2 }}
                  size='medium'
                  checked={bookingOne}
                  onChange={() => console.log('')}
                />
              }
              label='Show Employee'
            />
          </Grid>
          <Grid item>
            <FormControlLabel
              sx={{
                marginTop: ' .5rem',
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 500,
                },
              }}
              control={
                <Switch
                  defaultChecked={true}
                  sx={{ mr: 2 }}
                  size='medium'
                  checked={bookingOne}
                  onChange={() => setBookingOne(!bookingOne)}
                />
              }
              label='Hide item Quantity'
            />
          </Grid>
          <Grid item>
            <FormControlLabel
              sx={{
                marginTop: ' .5rem',
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 500,
                },
              }}
              control={
                <Switch
                  defaultChecked={true}
                  sx={{ mr: 2 }}
                  size='medium'
                  checked={bookingOne}
                  onChange={() => setBookingOne(!bookingOne)}
                />
              }
              label='Hide Vat'
            />
          </Grid>
          <Grid item>
            <FormControlLabel
              sx={{
                marginTop: ' .5rem',
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 500,
                },
              }}
              control={
                <Switch
                  defaultChecked={true}
                  sx={{ mr: 2 }}
                  size='medium'
                  checked={bookingOne}
                  onChange={() => setBookingOne(!bookingOne)}
                />
              }
              label='Hide Change'
            />
          </Grid>
          <Grid item>
            <FormControlLabel
              sx={{
                marginTop: ' .5rem',
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 500,
                },
              }}
              control={
                <Switch
                  defaultChecked={true}
                  sx={{ mr: 2 }}
                  size='medium'
                  checked={bookingOne}
                  onChange={() => setBookingOne(!bookingOne)}
                />
              }
              label='Hide Payment method'
            />
          </Grid>
        </Grid>
        <Grid item mt={4}>
          <Typography
            sx={{
              color: (theme) => theme.palette.primary.main,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center', // Align items vertically in the center
              position: 'relative',
              zIndex: 1,
            }}
            onClick={handleClick}
          >
            <UploadFile
              sx={{
                p: 0,
                m: 0,
                mr: 1,
                cursor: 'pointer',
              }}
            />
            Upload image(s)
            <input
              id='fileInput'
              style={{
                display: 'none',
              }}
              ref={hiddenFileInput}
              type='file'
              onChange={onImageChange}
            />
          </Typography>
          <Grid container mt={2}>
            {imageURLs.map((item) => (
              <ImageFile item={item} handleDelete={handlePictureDelete} />
            ))}
          </Grid>
        </Grid>
        <Grid item mt={2}>
          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
            <Button variant='outlined' onClick={() => console.log("")}>
              Cancel
            </Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
              onClick={() => console.log("")}
            >
              Save
            </Button>
          </Box>
        </Grid>
      </Grid>
    </>
  )
} 