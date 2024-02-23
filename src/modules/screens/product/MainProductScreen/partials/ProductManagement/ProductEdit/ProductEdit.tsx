import { useState, useEffect, useRef } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import {
  Body2,
  InputText,
  Select,
  MenuItem,
  Box,
} from '@flyksoft/design/components';
import { FormControlLabel, Switch } from '@flyksoft/design/components/importer';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { UploadFile } from '@flyksoft/icons/svg/common/UploadFile';
import { ImageFile } from '../../../AddProduct/partials/ImageFile';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { useNavigate, useLocation } from 'react-router-dom';
import { ROUTES } from '@flyksoft/routes/router';

export const EditProduct = () => {
  const [brand, setBrand] = useState<string>('');
  const [category, setCategory] = useState<string>('');
  const [vat, setVat] = useState<string>('');
  const [vendor, setVendor] = useState<string>('');
  const [date, setDate] = useState<string>('');
  const [processingTime, setProcessingTime] = useState<string>('');
  const [images, setImages] = useState<File[]>([]);
  const [imageURLs, setImageURLs] = useState<string[]>([]);
  const [trackInventory, setTrackInventory] = useState<boolean>(false);
  const [backBarProduct, setBackBarProduct] = useState<boolean>(false);
  const [retailProduct, setRetailProduct] = useState<boolean>(false);
  const [sellProductOnline, setSellProductOnline] = useState<boolean>(false);
  const [calculateCommission, setCalculateCommission] =
    useState<boolean>(false);
  const [assignAnEmployee, setAssignAnEmployee] = useState<boolean>(false);
  const [considerRevenue, setConsiderRevnue] = useState<boolean>(false);
  const [automaticalyAdd, setAutomaticalyAdd] = useState<boolean>(false);
  const hiddenFileInput = useRef(null);
  const [branch, setBranch] = useState<string>('');
  const [storage, setStorage] = useState<string>('');
  const location = useLocation();
  console.log('location: ', location);
  function handleProccesChange() {
    setProcessingTime(1);
  }
  const navigate = useNavigate();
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
    <Grid
      container
      m={5}
      mr={25}
      p={2}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '600px',
      }}
      direction='column'
    >
      <Grid item>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
            fontSize: '20px',
          }}
          mb={2}
        >
          Edit Product
        </Body2>
        <Grid item mb={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={2}
          >
            Barcode
          </Body2>
          <InputText size='small' placeholder='Enter the barcode' />
        </Grid>
        <Grid item mb={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={2}
          >
            Product Name
          </Body2>
          <InputText size='small' placeholder='Enter product name' />
        </Grid>{' '}
      </Grid>
      <Grid item mb={2}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={2}
        >
          Description
        </Body2>
        <InputText size='small' placeholder='Enter the description' />
      </Grid>
      <Grid item mb={2}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          Brand Name
        </Body2>
        <Select
          onChange={(value) => {
            setBrand(value);
          }}
          defaultValue='select brand'
          fullWidth
        >
          {[
            { value: 'GUCCI', lable: 'GUCCI' },
            { value: 'RALF', lable: 'RALF' },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
        <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
          <AddSquare
            style={{ cursor: 'pointer' }}
            onClick={() => navigate(ROUTES.PRODUCT_ADD_ADD_BRAND.main.href)}
          />{' '}
          <Body2
            alignItems='center'
            justifyContent='center'
            display='flex'
            sx={{
              ml: 1,
              color: (theme: any) => theme.palette.primary.main,
              cursor: 'pointer',
            }}
            onClick={() => navigate(ROUTES.PRODUCT_ADD_ADD_BRAND.main.href)}
          >
            Add Brand
          </Body2>
        </Box>
      </Grid>
      <Grid item mb={2}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          Category Name
        </Body2>
        <Select
          onChange={(value) => {
            setCategory(value);
          }}
          defaultValue='select category'
          fullWidth
        >
          {[
            { value: 'first', lable: 'category one' },
            { value: 'second', lable: 'category two' },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
        <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
          <AddSquare
            style={{ cursor: 'pointer' }}
            onClick={() => navigate(ROUTES.PRODUCT_ADD_ADD_CATEGORY.main.href)}
          />{' '}
          <Body2
            alignItems='center'
            justifyContent='center'
            display='flex'
            sx={{
              ml: 1,
              color: (theme: any) => theme.palette.primary.main,
              cursor: 'pointer',
            }}
            onClick={() => navigate(ROUTES.PRODUCT_ADD_ADD_CATEGORY.main.href)}
          >
            Add Category
          </Body2>
        </Box>
      </Grid>
      <Grid container justifyContent='space-between'>
        <Grid item lg={5.8} mb={3} mr={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            purchase cost (Optional)
          </Body2>
          <InputText size='small' placeholder='e.g. AED 30.00' />
        </Grid>
        <Grid item lg={5.8} mb={3}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            Sell price
          </Body2>
          <InputText size='small' placeholder='e.g. AED 30.00' />
        </Grid>
      </Grid>
      <Grid container justifyContent='space-between'>
        <Grid item lg={5.8} mb={3} mr={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            Quantity
          </Body2>
          <InputText
            size='small'
            placeholder='Enter the desired quantity on hand'
          />
        </Grid>
        <Grid item lg={5.8} mb={3}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            Reorder Level
          </Body2>
          <InputText size='small' placeholder='Enter the number' />
        </Grid>
      </Grid>
      <Grid item mb={2}>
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
            setBranch(value);
          }}
          defaultValue='Beautiful Minds Salon'
          fullWidth
        >
          {[
            { value: '5%', lable: 'salon1' },
            { value: '10%', lable: 'salon2' },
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
          }}
          mb={1}
        >
          Storage
        </Body2>
        <Select
          onChange={(value) => {
            setStorage(value);
          }}
          defaultValue='Beautiful Minds Salon'
          fullWidth
        >
          {[
            { value: '5%', lable: 'salon1' },
            { value: '10%', lable: 'salon2' },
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
          }}
          mb={2}
        >
          Points
        </Body2>
        <InputText size='small' placeholder='e.g. 10' />
      </Grid>
      <Grid item mb={2}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          Vat
        </Body2>
        <Select
          onChange={(value) => {
            setVat(value);
          }}
          defaultValue='5%'
          fullWidth
        >
          {[
            { value: '5%', lable: '5%' },
            { value: '10%', lable: '10%' },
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
          }}
          mb={1}
        >
          Vendor
        </Body2>
        <Select
          onChange={(value) => {
            setDate(value);
          }}
          defaultValue='None'
          fullWidth
        >
          {[
            { value: '2024/1/1', lable: '2024/1/1' },
            { value: '2024/1/2', lable: '2024/1/1' },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
        <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
          <AddSquare
            style={{ cursor: 'pointer' }}
            onClick={() => navigate(ROUTES.PRODUCT_ADD_ADD_VENDOR.main.href)}
          />{' '}
          <Body2
            alignItems='center'
            justifyContent='center'
            display='flex'
            sx={{
              ml: 1,
              color: (theme: any) => theme.palette.primary.main,
              cursor: 'pointer',
            }}
            onClick={() => navigate(ROUTES.PRODUCT_ADD_ADD_VENDOR.main.href)}
          >
            Add Vendor
          </Body2>
        </Box>
      </Grid>
      <Grid item mb={2}>
        <FormControlLabel
          control={
            <Switch
              checked={trackInventory}
              onChange={() => setTrackInventory(!trackInventory)}
              name='inventory'
            />
          }
          label='Track Inventory'
        />
      </Grid>
      <Grid container justifyContent='space-between'>
        <Grid item lg={7.5} mb={3} mr={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            Desired quantity on hand
          </Body2>
          <InputText
            size='small'
            placeholder='Enter the desired quantity on hand'
          />
        </Grid>
        <Grid item lg={3.8} mb={3}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            Low quantity warning
          </Body2>
          <InputText size='small' placeholder='Enter the number' />
        </Grid>
      </Grid>
      <Grid item mb={2}>
        <FormControlLabel
          control={
            <Switch
              checked={backBarProduct}
              onChange={() => setBackBarProduct(!backBarProduct)}
              name='Backbar product'
            />
          }
          label='Backbar product'
        />
      </Grid>
      <Grid item mb={2}>
        <FormControlLabel
          control={
            <Switch
              checked={retailProduct}
              onChange={() => setRetailProduct(!retailProduct)}
              name='Retail product'
            />
          }
          label='Retail product'
        />
      </Grid>
      <Grid item mb={2}>
        <FormControlLabel
          control={
            <Switch
              checked={sellProductOnline}
              onChange={() => setSellProductOnline(!sellProductOnline)}
              name='Sell product online'
            />
          }
          label='Sell product online'
        />
      </Grid>
      <Grid item mb={2}>
        <FormControlLabel
          control={
            <Switch
              checked={calculateCommission}
              onChange={() => setCalculateCommission(!calculateCommission)}
              name='Calculate Commission for Sales'
            />
          }
          label='Calculate Commission for Sales'
        />
      </Grid>
      <Grid item mb={2}>
        <FormControlLabel
          control={
            <Switch
              checked={assignAnEmployee}
              onChange={() => setAssignAnEmployee(!assignAnEmployee)}
              name='Assign an employee to sale'
            />
          }
          label='Assign an employee to sale'
        />
      </Grid>
      <Grid item mb={2}>
        <FormControlLabel
          control={
            <Switch
              checked={considerRevenue}
              onChange={() => setConsiderRevnue(!considerRevenue)}
              name='Consider as sales revenue in reports'
            />
          }
          label='Consider as sales revenue in reports'
        />
      </Grid>
      <Grid item mb={2}>
        <FormControlLabel
          control={
            <Switch
              checked={automaticalyAdd}
              onChange={() => setAutomaticalyAdd(!automaticalyAdd)}
              name='Automatically add to all new sales'
            />
          }
          label='Automatically add to all new sales'
        />
      </Grid>
      <Grid item mb={2}>
        <Body2 mb={4}>Photos</Body2>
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
    </Grid>
  );
};
