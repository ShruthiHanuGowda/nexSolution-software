import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '@mui/system';

import {
  Body2,
  Box,
  Button,
  InputText,
  MenuItem,
  Select,
} from '@flyksoft/design/components';
import { Grid } from '@flyksoft/design/components/importer';
import { UploadFile } from '@flyksoft/icons/svg/common/UploadFile';
import { ImageFile } from '@flyksoft/modules/screens/product/MainProductScreen/AddProduct/partials/ImageFile';

export const AddBranchAddPart = (props: any) => {
  const hiddenFileInput = useRef(null);
  const [branchName, setBranchName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [branchType, setBranchType] = useState('');
  const [gender, setGender] = useState('');
  const [description, setDescription] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [serviceTaxRate, setServiceTaxRate] = useState('');
  const [productTaxRate, setProductTaxRate] = useState('');
  const [verEmail, setVerEmail] = useState('');
  const [verPhone, setVerPhone] = useState('');
  const [images, setImages] = useState<File[]>([]);
  const [imageURLs, setImageURLs] = useState<string[]>([]);
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const isInEditMode = location.pathname.includes('/edit');
  console.log('editmode: ', isInEditMode);
  const containerStyles = {
    m: { sm: 2, md: 2, lg: 5 },
    mr: { sm: 0, md: 0, lg: 15 },
    ml: { xl: 5, lg: 5 },
    p: 2,
    lg: isInEditMode ? 8 : null,
    sx: {
      borderRadius: (theme: any) => theme.spacing(2.5),
      border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
      backgroundColor: (theme: any) => theme.palette.background.paper,
      width: isInEditMode ? 'auto' : '600px',
      [theme.breakpoints.down('sm')]: {
        width: isInEditMode ? 'auto' : '600px', // Adjust as needed for screens under 800px
      },
    },
    direction: 'column',
  };

  useEffect(() => {
    if (images.length < 1) return;
    const newImageUrls: any[] = [];
    images.forEach((image) => newImageUrls.push(URL.createObjectURL(image)));
    setImageURLs(newImageUrls);
  }, [images]);

  function onImageChange(e: any) {
    setImages([...images, ...e.target.files]);
  }

  const handleClick = (event) => {
    hiddenFileInput.current.click();
  };

  const handlePictureDelete = (link: string) => {
    let newImagesUrls: any[] = [];
    newImagesUrls = imageURLs.filter((image) => {
      return image !== link;
    });
    setImageURLs(newImagesUrls);
  };

  return (
    <>
      <Grid {...containerStyles} direction='column'>
        <Grid item mb={3}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
              fontSize: '20px',
            }}
            mb={4}
            mt={2}
          >
            {isInEditMode ? 'Edit Branch' : 'New Branch'}
          </Body2>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
                fontSize: 13,
              }}
              mb={1}
            >
              Branch Name
            </Body2>
            <InputText
              value={branchName}
              onChange={(e) => setBranchName(e.target.value)}
              size='small'
              placeholder='Beautiful Minds Salon'
            />
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
                fontSize: 13,
              }}
              mb={1}
            >
              Address
            </Body2>
            <InputText
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              size='small'
              placeholder='address'
            />
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
                fontSize: 13,
              }}
              mb={1}
            >
              City
            </Body2>
            <InputText
              value={city}
              onChange={(e) => setCity(e.target.value)}
              size='small'
              placeholder='city'
            />
          </Grid>
          <Grid item mb={2}>
            <Grid container sx={{ justifyContent: 'space-between' }}>
              <Grid item lg={5}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  State
                </Body2>
                <InputText
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  size='small'
                  placeholder='State'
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
                  Zip Code
                </Body2>
                <InputText
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  size='small'
                  placeholder='Zip Code'
                />
              </Grid>
            </Grid>
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
                fontSize: 13,
              }}
              mb={1}
            >
              Branch Type
            </Body2>
            <Select
              onChange={(value) => {
                setBranchType(value);
              }}
              defaultValue='Spa'
              fullWidth
            >
              {[
                { value: 'Spa', lable: 'Spa' },
                { value: 'Medspa', lable: 'Medspa' },
                { value: 'Salon', lable: 'Salon' },
                { value: 'Fitness', lable: 'Fitness' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
                fontSize: 13,
              }}
              mb={1}
            >
              Gender
            </Body2>
            <Select
              onChange={(value) => {
                setGender(value);
              }}
              defaultValue='Female'
              fullWidth
            >
              {[
                { value: 'Female', lable: 'Female' },
                { value: 'Male', lable: 'Male' },
                { value: 'None', lable: 'None' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid item>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
                fontSize: 13,
              }}
              mb={1}
            >
              Description
            </Body2>
            <InputText
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              size='small'
              placeholder='Enter description'
            />
          </Grid>
          <Grid item mt={4} mb={4}>
            <Body2 fontSize={16} fontWeight={600}>
              Contact Details
            </Body2>
          </Grid>
          <Grid item mb={3}>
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              size='small'
              placeholder='mohammadib2024@gmail.com'
            />
          </Grid>
          <Grid item mb={3}>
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
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              size='small'
              placeholder='+971546879201'
            />
          </Grid>
          <Grid item mt={2} mb={4}>
            <Body2 mb={2} fontSize={16} fontWeight={600}>
              Taxes
            </Body2>
            <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
              Tax rates will be automatically applied at checkout. You can turn
              them off for specific services and products if needed.
            </Body2>
          </Grid>
          <Grid item mt={2} mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
                fontSize: 13,
              }}
              mb={1}
            >
              Service Tax Rate
            </Body2>
            <InputText
              value={serviceTaxRate}
              onChange={(e) => setServiceTaxRate(e.target.value)}
              size='small'
              placeholder='5%'
              type='number'
            />
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
                fontSize: 13,
              }}
              mb={1}
            >
              Product Tax Rate
            </Body2>
            <InputText
              value={productTaxRate}
              onChange={(e) => setProductTaxRate(e.target.value)}
              size='small'
              placeholder='5%'
              type='number'
              inputProps={{
                min: 0,
              }}
            />
          </Grid>

          <Grid item mb={4} mt={4}>
            <Body2 fontSize={16} fontWeight={600}>
              Verification
            </Body2>
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
                fontSize: 13,
              }}
              mb={1}
            >
              Enter the 6-digit code we sent to mohammadib2024@gmail.com
            </Body2>
            <InputText
              value={verEmail}
              onChange={(e) => setVerEmail(e.target.value)}
              size='small'
              placeholder='Verification code'
            />
            <Body2 fontSize={11} fontWeight={500}>
              Send a new code
            </Body2>
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
                fontSize: 13,
              }}
              mb={1}
            >
              Enter the 6-digit code we sent to +971546879201
            </Body2>
            <InputText
              value={verPhone}
              onChange={(e) => setVerPhone(e.target.value)}
              size='small'
              placeholder='Verification code'
            />
            <Body2 fontSize={11} fontWeight={500}>
              Send a new code
            </Body2>
          </Grid>
          <Grid item>
            <Body2 fontSize={16} fontWeight={600}>
              Photos
            </Body2>
          </Grid>
          <Grid item mt={4} sx={{ display: 'flex', justifyContent: 'row' }}>
            <UploadFile
              sx={{
                p: 0,
                m: 0,
                mr: 1,
                cursor: 'pointer',
              }}
              onClick={handleClick}
            />
            <Body2
              onClick={handleClick}
              sx={{ color: '#5546A0', cursor: 'pointer' }}
            >
              Upload image(s)
            </Body2>
            <input
              id='fileInput'
              style={{
                display: 'none',
              }}
              ref={hiddenFileInput}
              type='file'
              onChange={onImageChange}
            />
          </Grid>
          <Grid container mt={2}>
            {imageURLs.map((item) => (
              <ImageFile item={item} handleDelete={handlePictureDelete} />
            ))}
          </Grid>
          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
            <Button variant='outlined'>Cancel</Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
            >
              Create
            </Button>
          </Box>
        </Grid>
      </Grid>
    </>
  );
};
