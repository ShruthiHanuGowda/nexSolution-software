import { LoadingButton } from '@mui/lab';
import {
  Checkbox,
  ListItemText,
  Select,
  styled,
  TextField,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';
import { useDeleteBrand, useGetBrands } from 'apis/Brand/BrandApi';
import {
  useDeleteCategoryMutation,
  useFetchCategoriesQuery,
} from 'apis/Category/categoryApi';
import { useUploadImages } from 'apis/File/fileApi';
import {
  useCreateProduct,
  useGetProductDetails,
  useGetUpdateProduct,
} from 'apis/Product/ProductApi';
import { useGetBranches } from 'apis/settings/Business/branch';
import { useGetVatsQuery } from 'apis/Vat/vatApis';
import { useDeleteVendor, useGetVendors } from 'apis/Vendor/VendorApi';
import dayjs from 'dayjs';
import { useFormik } from 'formik';
import { atom, useAtom, useAtomValue, useSetAtom } from 'jotai';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { productSchema } from 'schemas';
import { selectedBranchIdAtom } from 'store/jotai/branch';

import { Body2, Box, Button, InputText, MenuItem } from '@flyksoft/design/components';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import {
  FormControlLabel,
  Grid,
  Switch,
} from '@flyksoft/design/components/importer';
import { UploadFile } from '@flyksoft/icons/svg/common/UploadFile';
import AlertModal from '@flyksoft/modules/Components/Share/AlertModal';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

import { globalErrorAtom } from 'store/jotai/globalAtom';
import { TFile } from 'types/common';
import AddBrandModal from './partials/AddBrandModal';
import AddCategoryModal from './partials/AddCategoryModal';
import EditBrandModal from './partials/EditBrandModal';
import EditCatModal from './partials/EditCatModal';
import { ImageFile } from './partials/ImageFile';
import ManageBrandModal, {
  selectedBrandAtom,
} from './partials/ManageBrandModal';
import ManageCategoryModal, {
  selectedCategoryAtom,
} from './partials/ManageCategoryModal';
import ManageVendorModal, {
  selectedVendorAtom,
} from './partials/ManageVendorModal';

export const editBrandModalAtom = atom(false);
export const addBrandModalAtom = atom(false);
export const manageBrandModalAtom = atom(false);
export const deleteBrandModalAtom = atom(false);

export const manageCategoryModalAtom = atom(false);
export const editCategoryModalAtom = atom(false);
export const addCategoryModalAtom = atom(false);
export const deleteCategoryModalAtom = atom(false);

export const manageVendorModalAtom = atom(false);
export const editVendorModalAtom = atom(false);
export const addVendorModalAtom = atom(false);
export const deleteVendorModalAtom = atom(false);

const AddProduct = () => {
  const { t } = useTranslation();

  const [loading, setLoading] = useState<boolean>(false);
  const [, setError] = useAtom(globalErrorAtom);
  const [images, setImages] = useState<{ file: string; url: string }[]>([]);
  const [editImages, setEditImages] = useState<{ file: string; url: string }[]>(
    []
  );
  const [editBrandModal, setEditBrandModal] = useAtom(editBrandModalAtom);
  const [addBrandModal, setAddBrandModal] = useAtom(addBrandModalAtom);
  const [manageBrandModal, setManageBrandModal] = useAtom(manageBrandModalAtom);
  const selectedBrand = useAtomValue(selectedBrandAtom);
  const [deleteBrandModal, setDeleteBrandModal] = useAtom(deleteBrandModalAtom);

  const [manageCategoryModal, setManageCategoryModal] = useAtom(
    manageCategoryModalAtom
  );
  const [editCategoryModal, setEditCategoryModal] = useAtom(
    editCategoryModalAtom
  );
  const [addCategoryModal, setAddCategoryModal] = useAtom(addCategoryModalAtom);
  const [deleteCategoryModal, setDeleteCategoryModal] = useAtom(
    deleteCategoryModalAtom
  );

  const [manageVendorModal, setManageVendorModal] = useAtom(
    manageVendorModalAtom
  );

  const [deleteVendorModal, setDeleteVendorModal] = useAtom(
    deleteVendorModalAtom
  );

  const selectedVendor = useAtomValue(selectedVendorAtom);
  const [selectedVat, setSelectedVat] = useState('');

  const hiddenFileInput = useRef<HTMLInputElement>(null);
  const { id } = useParams();
  const { data: productDetail } = useGetProductDetails(id!);

  const navigate = useNavigate();
  const setAlert = useSetAtom(alertAtom);

  const createProduct = useCreateProduct();
  const uploadImages = useUploadImages();
  const { data: brands } = useGetBrands();

  const { data: vendors } = useGetVendors();
  const { data: vats, isLoading: isVatLoading } = useGetVatsQuery();
  const { branches } = useGetBranches();
  const { data: categories } = useFetchCategoriesQuery('product');

  const deleteBrand = useDeleteBrand();
  const deleteVendor = useDeleteVendor();
  const branchId = useAtomValue(selectedBranchIdAtom);

  const updateProduct = useGetUpdateProduct();

  const selectedCat = useAtomValue(selectedCategoryAtom);
  const deleteCategoryMutation = useDeleteCategoryMutation();

  const handleDeleteCat = () => {
    if (selectedCat?.id) {
      deleteCategoryMutation.mutate(selectedCat?.id);
    }

    setDeleteCategoryModal(false);
  };

  const isEditMode = location?.pathname.includes('edit-product');
  const handleDeleteBrand = () => {
    deleteBrand.mutate(selectedBrand?.id);
    setDeleteBrandModal(false);
  };
  const handleDeleteVendor = () => {
    deleteVendor.mutate(selectedVendor?.id);
    setDeleteVendorModal(false);
  };
  useEffect(() => {
    if (productDetail) {
      // Set Formik values based on productDetail
      setValues({
        barcode: productDetail?.barcode,
        name: productDetail?.name,
        description: productDetail?.description,
        useFor: productDetail?.useFor,
        size: productDetail?.size,
        brand: productDetail?.brand?.id,
        category: productDetail?.category?.id,
        businessCost: productDetail?.businessCost ?? 0,
        price: productDetail?.price ?? 0,
        quantity: productDetail?.quantity ?? 0,
        orderLevel: productDetail?.reorderLevel ?? 0,
        branches: productDetail?.branches?.map((branch) => branch.id),
        storage: productDetail?.storage?.id,
        points: productDetail?.points ?? 0,
        vat: productDetail?.vat?.id,
        vendor: productDetail?.vendor?.id,
        purchaseDate: productDetail?.purchaseDate,
        enableTrackInventory: productDetail?.enableTrackInventory,
        enableBackbar: productDetail?.enableBackbar,
        enableRetail: productDetail?.enableRetail,
        enableSaleOnline: productDetail?.enableSaleOnline,
        enableCalculateCommission: productDetail?.enableCalculateCommission,
        enableEmployeeToSale: productDetail?.enableEmployeeToSale,
        enableRevenueInReports: productDetail?.enableRevenueInReports,
        enableAutomaticallyAdd: productDetail?.enableAutomaticallyAdd,
        images: productDetail?.images,
      });
      setImages(productDetail?.images);
      setEditImages(productDetail?.images);
    }
  }, [productDetail]);

  useEffect(() => {
    // If there is a branchId, set it as the default selected value
    if (branchId) {
      setFieldValue('branches', [branchId]);
    }
  }, [branchId]);

  const onSubmit = async (values, actions) => {
    setLoading(true);
    if (isEditMode) {

      updateProduct.mutate({
        ...values,
        id: id,
        images: editImages.map((image) => image.file),
        // purchaseDate: formatDate(values?.purchaseDate)
      }, {
        onSuccess: () => {
          setLoading(false);
          setAlert({
            open: true,
            message: 'Product updated successfully',
            severity: 'success',
          });
          actions.resetForm();
        },
        onError: (e: any) => {
          setError(e?.message);
          setLoading(false);
        }
      });
    } else {
      createProduct.mutate(values, {
        onSuccess: () => {
          setLoading(false);
          setAlert({
            open: true,
            message: 'Product added successfully',
            severity: 'success',
          });
          actions.resetForm();
        },
        onError: (e: any) => {
          setError(e?.message);
          setLoading(false);
        }
      });
    }
  };

  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldValue,
    setValues,
  } = useFormik({
    initialValues: {
      barcode: '',
      name: '',
      description: '',
      useFor: '',
      size: '',
      brand: '',
      category: '',
      businessCost: 0,
      price: 0,
      quantity: 0,
      orderLevel: 0,
      branches: [] as string[],
      storage: '',
      points: 0,
      vat: '',
      vendor: '',
      purchaseDate: '',
      enableTrackInventory: true,
      enableBackbar: false,
      enableRetail: true,
      enableSaleOnline: true,
      enableCalculateCommission: true,
      enableEmployeeToSale: true,
      enableRevenueInReports: true,
      enableAutomaticallyAdd: false,
      images: [],
    },
    validationSchema: productSchema,
    onSubmit,
  });

  useEffect(() => {
    if ((vats?.results?.length ?? 0) > 0 && (values?.vat?.length ?? 0) == 0) {
      setFieldValue('vat', vats?.results?.[0]?.id);
      setSelectedVat(String(vats?.results?.[0]?.amount) || 'Select an option');
      return;
    }

    // Update selectedVat when vats data changes
    const vat = vats?.results?.find((vat) => vat.id === values.vat);
    setSelectedVat(String(vat?.amount) || 'Select an option');
  }, [vats, values.vat]);

  useEffect(() => {
    if (isEditMode) {
      if (uploadImages?.data?.results?.length) {
        setEditImages([
          // ...images,
          ...editImages,
          ...(Array.isArray(uploadImages?.data?.results)
            ? uploadImages?.data?.results
            : []),
        ]);
      }
    } else {
      setFieldValue(
        'images',
        uploadImages?.data?.results?.map((image) => image.file)
      );
    }
  }, [uploadImages?.data, setFieldValue, isEditMode, images]);

  function onImageChange(e: any) {
    if (isEditMode) {
      const newImages = [...e.target.files].map((file) => ({
        file,
        url: URL.createObjectURL(file),
      }));
      uploadImages.mutate([...newImages.map((image) => image.file)]);
    } else {
      const newImages = [...e.target.files].map((file) => ({
        file,
        url: URL.createObjectURL(file),
      }));
      setImages([...images, ...newImages]);
      uploadImages.mutate([
        ...images.map((image) => image.file),
        ...newImages.map((image) => image.file),
      ]);
    }
  }

  const handleClick = (event) => {
    hiddenFileInput?.current?.click?.();
  };

  const handlePictureDelete = (item: TFile) => {
    if (isEditMode && editImages?.length > 0) {
      const newEditImages = editImages.filter((image) => image.url !== item.url);
      setEditImages(newEditImages);
      setFieldValue(
        'images',
        editImages?.map((image) => image.file)
      );
    } else {
      const newImages = images.filter((image) => image.url !== item.url);
      setImages(newImages);
      setFieldValue(
        'images',
        images?.map((image) => image.file)
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} autoComplete='off'>
      <ManageBrandModal
        open={manageBrandModal}
        onClose={() => setManageBrandModal(false)}
      />
      <AddBrandModal
        open={addBrandModal}
        onClose={() => setAddBrandModal(false)}
      />
      <EditBrandModal
        open={editBrandModal}
        onClose={() => setEditBrandModal(false)}
      />
      <AlertModal
        body='This action cannot be undone. Are you sure you want to proceed?'
        title={`Delete brand ${selectedBrand?.name}`}
        isOpen={deleteBrandModal}
        onClose={() => setDeleteBrandModal(false)}
        onCancel={() => setDeleteBrandModal(false)}
        onSubmit={handleDeleteBrand}
        cancelText='Cancel'
        submitText='Delete'
      />
      <ManageCategoryModal
        open={manageCategoryModal}
        onClose={() => setManageCategoryModal(false)}
        type='product'
      />
      <AddCategoryModal
        open={addCategoryModal}
        onClose={() => setAddCategoryModal(false)}
        type='product'
      />
      <EditCatModal
        open={editCategoryModal}
        onClose={() => setEditCategoryModal(false)}
        type='product'
      />
      <AlertModal
        body='This action cannot be undone. Are you sure you want to proceed?'
        title={`Delete category ${selectedCat?.name}`}
        isOpen={deleteCategoryModal}
        onClose={() => setDeleteCategoryModal(false)}
        onCancel={() => setDeleteCategoryModal(false)}
        onSubmit={handleDeleteCat}
        cancelText='Cancel'
        submitText='Delete'
      />
      <AlertModal
        body='This action cannot be undone. Are you sure you want to proceed?'
        title={`Delete vendor ${selectedVendor?.name}`}
        isOpen={deleteVendorModal}
        onClose={() => setDeleteVendorModal(false)}
        onCancel={() => setDeleteVendorModal(false)}
        onSubmit={handleDeleteVendor}
        cancelText='Cancel'
        submitText='Delete'
      />
      <ManageVendorModal
        open={manageVendorModal}
        onClose={() => setManageVendorModal(false)}
      />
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
            {t('New Product')}
          </Body2>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={2}
            >
              {t('Barcode')}
            </Body2>
            <InputText
              size='small'
              placeholder={t('Enter the barcode')}
              value={values.barcode}
              id='barcode'
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.barcode && touched.barcode && (
              <ErrorTitle>{errors.barcode}</ErrorTitle>
            )}
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={2}
            >
              {t('Product Name')}
            </Body2>
            <InputText
              size='small'
              placeholder={t('Enter product name')}
              value={values.name}
              id='name'
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.name && touched.name && (
              <ErrorTitle>{errors.name}</ErrorTitle>
            )}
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
            {t('Description (Optional)')}
          </Body2>
          <InputText
            size='small'
            placeholder={t('Enter the description')}
            value={values.description}
            id='description'
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.description && touched.description && (
            <ErrorTitle>{errors.description}</ErrorTitle>
          )}
        </Grid>
        <Grid item mb={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={2}
          >
            {t('Use For (Optional)')}
          </Body2>
          <InputText
            size='small'
            placeholder={t('Enter the Use For')}
            value={values.useFor}
            id='useFor'
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.useFor && touched.useFor && (
            <ErrorTitle>{errors.useFor}</ErrorTitle>
          )}
        </Grid>
        <Grid item mb={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={2}
          >
            {t('Size')}
          </Body2>
          <InputText
            size='small'
            placeholder={t('Enter the Size')}
            value={values.size}
            id='size'
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.size && touched.size && (
            <ErrorTitle>{errors.size}</ErrorTitle>
          )}
        </Grid>
        <Grid item mb={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            {t('Brand Name')}
          </Body2>
          <Select
            fullWidth
            id='brand'
            onBlur={handleBlur}
            value={
              brands?.results?.find((brand) => brand.id === values.brand)
                ?.name || t('Select an option')
            }
            renderValue={(selected) => selected}
            onChange={(e) => {
              const selectedBrandName = e.target.value;
              const selectedBrand = brands?.results?.find(
                (brand) => brand.name === selectedBrandName
              );
              setFieldValue('brand', selectedBrand?.id as string);
            }}
          >
            {brands?.results?.map((brand: { name: string; id: string }) => (
              <MenuItem id={brand.id} value={brand.name}>
                {brand.name}
              </MenuItem>
            ))}
          </Select>
          {errors.brand && touched.brand && (
            <ErrorTitle>{errors.brand}</ErrorTitle>
          )}
          <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
            <Body2
              alignItems='center'
              justifyContent='center'
              display='flex'
              sx={{
                ml: 1,
                color: (theme: any) => theme.palette.primary.main,
                cursor: 'pointer',
              }}
              onClick={() => setManageBrandModal(true)}
            >
              {t('Manage Brand')}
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
            {t('Category Name')}
          </Body2>
          <Select
            fullWidth
            value={
              categories?.data?.results.find(
                (cat) => cat.id === values.category
              )?.name || t('Select an option')
            }
            id='category'
            onChange={(e) => {
              const selectedCategoryName = e.target.value;
              const selectedCategory = categories?.data?.results?.find(
                (cat) => cat.name === selectedCategoryName
              );
              setFieldValue('category', selectedCategory?.id as string);
            }}
            onBlur={handleBlur}
            renderValue={(selected) => selected}
          >
            {categories?.data?.results?.map(
              (cat: { name: string; id: string }) => (
                <MenuItem id={cat.id} value={cat.name}>
                  {cat.name}
                </MenuItem>
              )
            )}
          </Select>
          {errors.category && touched.category && (
            <ErrorTitle>{errors.category}</ErrorTitle>
          )}
          <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
            <Body2
              alignItems='center'
              justifyContent='center'
              display='flex'
              sx={{
                ml: 1,
                color: (theme: any) => theme.palette.primary.main,
                cursor: 'pointer',
              }}
              onClick={() => setManageCategoryModal(true)}
            >
              {t('Manage Category')}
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
              {t('Purchase cost')}
            </Body2>
            <InputText
              size='small'
              placeholder={t('e.g. AED 30.00')}
              value={values.businessCost}
              id='businessCost'
              onChange={handleChange}
              onBlur={handleBlur}
              type='text'
              inputProps={{
                min: 0,
                step: '0.01'
              }}
            />
            {errors.businessCost && touched.businessCost && (
              <ErrorTitle>{errors.businessCost}</ErrorTitle>
            )}
          </Grid>
          <Grid item lg={5.8} mb={3}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              {t('Retail price')}
            </Body2>
            <InputText
              size='small'
              placeholder={t('e.g. AED 30.00')}
              value={values.price}
              id='price'
              onChange={handleChange}
              onBlur={handleBlur}
              type='text'
              inputProps={{
                min: 0,
              }}
            />
            {errors.price && touched.price && (
              <ErrorTitle>{errors.price}</ErrorTitle>
            )}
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
              {t('Quantity')}
            </Body2>
            <InputText
              size='small'
              placeholder={t('Enter the desired quantity on hand')}
              value={values.quantity}
              id='quantity'
              onChange={handleChange}
              onBlur={handleBlur}
              type='number'
              inputProps={{
                // min: 0,
              }}
            />
            {errors.quantity && touched.quantity && (
              <ErrorTitle>{errors.quantity}</ErrorTitle>
            )}
          </Grid>
          <Grid item lg={5.8} mb={3}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              {t('Reorder Level')}
            </Body2>
            <InputText
              size='small'
              placeholder={t('Enter the number')}
              value={values.orderLevel}
              id='orderLevel'
              onChange={handleChange}
              onBlur={handleBlur}
              type='number'
              inputProps={{
                min: 0,
              }}
            />
            {errors.orderLevel && touched.orderLevel && (
              <ErrorTitle>{errors.orderLevel}</ErrorTitle>
            )}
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
            {t('Branch')}
          </Body2>
          <Select
            id='branches'
            multiple
            onBlur={handleBlur}
            value={values.branches || []}
            onChange={(e) => {
              setFieldValue('branches', e.target.value);
            }}
            renderValue={(selected: string[]) =>
              branches
                ? branches
                  .filter((branch) => selected.includes(branch?.id))
                  .map((branch) => branch.name)
                  .join(', ')
                : ''
            }
            fullWidth
          >
            {branches?.map((cat: { name: string; id: string }) => (
              <MenuItem id={cat.id} value={cat.id}>
                <Checkbox checked={values.branches.indexOf(cat.id) > -1} />
                <ListItemText primary={cat.name} />
              </MenuItem>
            ))}
          </Select>
          {errors.branches && touched.branches && (
            <ErrorTitle>{errors.branches}</ErrorTitle>
          )}
        </Grid>
        <Grid item mb={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            {t('Storage')}
          </Body2>
          <Select
            fullWidth
            id='storage'
            onBlur={handleBlur}
            value={
              branches?.find((branch) => branch.id === values.storage)?.name ||
              t('Select an option')
            }
            onChange={(e) => {
              const selectedBranchName = e.target.value;
              const selectedBranch = branches?.find(
                (branch) => branch.name === selectedBranchName
              );
              setFieldValue('storage', selectedBranch?.id as string);
            }}
            renderValue={(selected) => selected}
          >
            {branches?.map((cat: { name: string; id: string }) => (
              <MenuItem id={cat.id} value={cat.name}>
                {cat.name}
              </MenuItem>
            ))}
          </Select>
          {errors.storage && touched.storage && (
            <ErrorTitle>{errors.storage}</ErrorTitle>
          )}
        </Grid>
        <Grid item mb={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={2}
          >
            {t('Points')}
          </Body2>
          <InputText
            size='small'
            placeholder={t('e.g. 10')}
            value={values.points}
            id='points'
            onChange={handleChange}
            onBlur={handleBlur}
            type='number'
            inputProps={{
              min: 0,
            }}
          />
          {errors.points && touched.points && (
            <ErrorTitle>{errors.points}</ErrorTitle>
          )}
        </Grid>
        <Grid item mb={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            {t('Vat')}
          </Body2>

          <Select
            fullWidth
            id='vat'
            onBlur={handleBlur}
            value={selectedVat}
            onChange={(e) => {
              const selectedVatAmount = e.target.value;
              const selectedVat = vats?.results?.find(
                (vat) => String(vat.amount) == selectedVatAmount
              );
              setFieldValue('vat', selectedVat?.id as string);
            }}
          >
            {vats?.results?.map((vat) => (
              <MenuItem key={vat.id} value={vat.amount}>
                {vat.amount}
              </MenuItem>
            ))}
          </Select>
          {errors.vat && touched.vat && <ErrorTitle>{errors.vat}</ErrorTitle>}
        </Grid>
        <Grid item mb={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            {t('Vendor')}
          </Body2>
          <Select
            fullWidth
            id='vendor'
            onBlur={handleBlur}
            value={
              vendors?.results.find((vendor) => vendor.id === values.vendor)
                ?.name || t('Select an option')
            }
            onChange={(e) => {
              const selectedVendorName = e.target.value;
              const selectedVendor = vendors?.results?.find(
                (vendor) => vendor.name === selectedVendorName
              );
              setFieldValue('vendor', selectedVendor?.id as string);
            }}
            renderValue={(selected) => selected}
          >
            {vendors?.results?.map((vendor: { name: string; id: string }) => (
              <MenuItem id={vendor.id} value={vendor.name}>
                {vendor.name}
              </MenuItem>
            ))}
          </Select>
          {errors.vendor && touched.vendor && (
            <ErrorTitle>{errors.vendor}</ErrorTitle>
          )}
          <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
            <Body2
              alignItems='center'
              justifyContent='center'
              display='flex'
              sx={{
                ml: 1,
                color: (theme: any) => theme.palette.primary.main,
                cursor: 'pointer',
              }}
              onClick={() => {
                setManageVendorModal(true);
              }}
            >
              {t('Manage Vendor')}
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
            {t('Purchase date')}
          </Body2>
          <StyledDatePicker
            value={dayjs(values.purchaseDate)}
            onChange={(date: any) => {
              if (date && dayjs(date).isValid()) {
                setFieldValue('purchaseDate', dayjs(date).format('YYYY-MM-DD'));
              }
            }}

            // onBlur={handleBlur}
            slots={{
              textField: params => <TextField id='purchaseDate' {...params} />
            }}
          />
          {errors.purchaseDate && touched.purchaseDate && (
            <ErrorTitle>{errors.purchaseDate}</ErrorTitle>
          )}
        </Grid>
        <Grid item mb={2}>
          <FormControlLabel
            control={
              <Switch
                name='inventory'
                checked={values.enableTrackInventory}
                onChange={() =>
                  setFieldValue(
                    'enableTrackInventory',
                    !values.enableTrackInventory
                  )
                }
              />
            }
            label={t('Track Inventory')}
          />
        </Grid>

        <Grid item mb={2}>
          <FormControlLabel
            control={
              <Switch
                name='Backbar product'
                checked={values.enableBackbar}
                onChange={() =>
                  setFieldValue('enableBackbar', !values.enableBackbar)
                }
              />
            }
            label={t('Backbar product')}
          />
        </Grid>
        <Grid item mb={2}>
          <FormControlLabel
            control={
              <Switch
                name='Retail product'
                checked={values.enableRetail}
                onChange={() =>
                  setFieldValue('enableRetail', !values.enableRetail)
                }
              />
            }
            label={t('Retail product')}
          />
        </Grid>
        <Grid item mb={2}>
          <FormControlLabel
            control={
              <Switch
                name='Sell product online'
                checked={values.enableSaleOnline}
                onChange={() =>
                  setFieldValue('enableSaleOnline', !values.enableSaleOnline)
                }
              />
            }
            label={t('Sell product online')}
          />
        </Grid>
        <Grid item mb={2}>
          <FormControlLabel
            control={
              <Switch
                name='Calculate Commission for Sales'
                checked={values.enableCalculateCommission}
                onChange={() =>
                  setFieldValue(
                    'enableCalculateCommission',
                    !values.enableCalculateCommission
                  )
                }
              />
            }
            label={t('Calculate Commission for Sales')}
          />
        </Grid>
        <Grid item mb={2}>
          <FormControlLabel
            control={
              <Switch
                name='Assign an employee to sale'
                checked={values.enableEmployeeToSale}
                onChange={() =>
                  setFieldValue(
                    'enableEmployeeToSale',
                    !values.enableEmployeeToSale
                  )
                }
              />
            }
            label={t('Assign an employee to sale')}
          />
        </Grid>
        <Grid item mb={2}>
          <FormControlLabel
            control={
              <Switch
                name='Consider as sales revenue in reports'
                checked={values.enableRevenueInReports}
                onChange={() =>
                  setFieldValue(
                    'enableRevenueInReports',
                    !values.enableRevenueInReports
                  )
                }
              />
            }
            label={t('Consider as sales revenue in reports')}
          />
        </Grid>
        <Grid item mb={2}>
          <FormControlLabel
            control={
              <Switch
                name='Automatically add to all new sales'
                checked={values.enableAutomaticallyAdd}
                onChange={() =>
                  setFieldValue(
                    'enableAutomaticallyAdd',
                    !values.enableAutomaticallyAdd
                  )
                }
              />
            }
            label={t('Automatically add to all new sales')}
          />
        </Grid>
        <Grid item mb={2}>
          <Body2 mb={4}>{t('Photos')}</Body2>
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
            {t('Upload image(s)')}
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
            {uploadImages?.isLoading ? (
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: '100%',
                }}
              >
                <Loading />
              </Box>
            ) : isEditMode ? (
              editImages.map((image) => (
                <ImageFile
                  item={image}
                  handleDelete={handlePictureDelete}
                />
              ))
            ) : (
              images.map((image) => (
                <ImageFile
                  item={image}
                  handleDelete={handlePictureDelete}
                />
              ))
            )}
          </Grid>
        </Grid>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
          <Button variant='outlined' onClick={() => navigate('/en/product')}>
            {t('Cancel')}
          </Button>
          {uploadImages?.isLoading ? (
            <LoadingButton
              sx={{
                borderRadius: '10px !important',
                px: 3,
                width: '100px',
                '.MuiLoadingButton-loadingIndicator': {
                  color: '#fff',
                },
              }}
              loading
              variant='contained'
              loadingIndicator='uploading...'
            />
          ) : (
            <Button
              loading={loading}
              sx={{ px: 3 }}
              variant='contained'
              disabled={isSubmitting}
              type='submit'
            >
              {isEditMode ? t('Save') : t('Create')}
            </Button>
          )}
        </Box>
      </Grid>
    </form>
  );
};

export default AddProduct;
const StyledDatePicker = styled(DatePicker)({
  '& .MuiInputBase-root input': {
    padding: '8px',
  },
  '& .MuiButtonBase-root': {
    padding: '4px',
  },
});

const ErrorTitle = styled('p')({
  color: 'red',
  marginTop: '6px',
});
