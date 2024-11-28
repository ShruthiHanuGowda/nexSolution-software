import { AppContext } from '@flyksoft/app/App';
import {
  Body2,
  Box,
  Button,
  InputText,
  MenuItem,
} from '@flyksoft/design/components';
import {
  FormControlLabel,
  Grid,
  Switch,
} from '@flyksoft/design/components/importer';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { ImageFile } from '@flyksoft/modules/Components/ImageFile';
import AlertModal from '@flyksoft/modules/Components/Share/AlertModal';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { addCategoryModalAtom, deleteCategoryModalAtom, editCategoryModalAtom, manageCategoryModalAtom } from '@flyksoft/modules/screens/product/MainProductScreen/AddProduct';
import AddCategoryModal from '@flyksoft/modules/screens/product/MainProductScreen/AddProduct/partials/AddCategoryModal';
import EditCatModal from '@flyksoft/modules/screens/product/MainProductScreen/AddProduct/partials/EditCatModal';
import ManageCategoryModal, { selectedCategoryAtom } from '@flyksoft/modules/screens/product/MainProductScreen/AddProduct/partials/ManageCategoryModal';
import { ROUTES } from '@flyksoft/routes/router';
import { Checkbox, ListItemText, Select, styled } from '@mui/material';
import { useTheme } from '@mui/system';
import { Category, useDeleteCategoryMutation, useFetchCategoriesQuery } from 'apis/Category/categoryApi';
import { useUploadImages } from 'apis/File/fileApi';
import {
  useCreateServiceMutation,
  useGetServiceDetailsQuery,
  useUpdateServiceMutation,
} from 'apis/Service/serviceApis';
import { useGetBranches, useGetServiceID } from 'apis/settings/Business/branch';
import { useGetVatsQuery } from 'apis/Vat/vatApis';
import { Formik, useFormik } from 'formik';
import { atom, useAtom, useAtomValue } from 'jotai';
import { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ServiceSchema } from 'schemas';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { globalErrorAtom, localLoadingAtom } from 'store/jotai/globalAtom';
import UploadImages from './UploadImages';


export interface Time {
  isActive: boolean;
  start: number;
  end: number;
}

export interface Service {
  code: string;
  name: string;
  description: string;
  category: string;
  duration: number;
  price: number;
  branches: string[];
  vat: string;
  loyaltyPoint: number;
  processingTime: Time;
  bufferTime: Time;
  image: null;
  images: string[];
}
const initialState = {
  code: '',
  name: '',
  description: '',
  category: '',
  duration: 0,
  price: 0,
  branches: [],
  vat: '',
  loyaltyPoint: 0,
  processingTime: {
    isActive: false,
    start: 0,
    end: 0,
  },
  bufferTime: {
    isActive: false,
    start: 0,
    end: 0,
  },
  image: null,
  images: []
};
export const serviceStateAtom = atom<Service>(initialState);


export const AddService = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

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

  const selectedCat = useAtomValue(selectedCategoryAtom);
  const deleteCategoryMutation = useDeleteCategoryMutation();

  const handleDeleteCat = () => {
    if (selectedCat?.id) {
      deleteCategoryMutation.mutate(selectedCat?.id);
    }

    setDeleteCategoryModal(false);
  };
  // Assuming this script runs in the context of a webpage
  const url = window.location.href; // Get the current URL
  // Extract the ID
  const parts = url.split('/');
  const itemId = parts[parts.length - 3]; // Get the second last segment

  const { branch } = useGetServiceID(itemId as string);
  const [proccesingTime, setProccesingTime] = useState<boolean>(false);
  const [showServicePriceHome, setShowServicePriceHome] = useState(false);
  const branchId = useAtomValue(selectedBranchIdAtom);
  const { t } = useTranslation();
  const [bufferTime, setBufferingTime] = useState<boolean>(false);
  const [, setError] = useAtom(globalErrorAtom);
  const [loading, setLoading] = useAtom(localLoadingAtom);
  const { id } = useParams();
  const { extractFileName, setExtractFileName, extractFileURL, setExtractFileURL }: any = useContext(AppContext);
  const { data: serviceDetail, isLoading, refetch } = useGetServiceDetailsQuery(id!);
  const { data: uploadedURL } = useUploadImages();
  const uploadedData = uploadedURL?.results?.map((item) => item.url)

  const { data: categories } = useFetchCategoriesQuery('service');
  const { data: vats, isLoading: isVatLoading } = useGetVatsQuery();
  const { branches } = useGetBranches();
  const createServiceMutation = useCreateServiceMutation();
  const updateServiceMutation = useUpdateServiceMutation(extractFileURL);
  const [alert, setAlert] = useAtom(alertAtom);
  const [selectedVat, setSelectedVat] = useState('');

  useEffect(() => {
    if (serviceDetail) {
      // Set Formik values based on serviceDetail
      setValues({
        code: serviceDetail?.code,
        name: serviceDetail?.name,
        description: serviceDetail?.description,
        category: serviceDetail?.category?.id,
        duration: serviceDetail?.duration,
        price: serviceDetail?.price,
        branches: serviceDetail?.branches?.map((branch) => branch.id),
        vat: serviceDetail?.vat?.id,
        loyaltyPoint: serviceDetail?.loyaltyPoint,
        processingTime: serviceDetail?.processingTime,
        bufferTime: serviceDetail?.bufferTime,
        serviceAtHome: serviceDetail?.serviceAtHome,
        serviceAtHomePrice: serviceDetail?.serviceAtHomePrice ?? 0,
        images: serviceDetail?.images ?? [],
      });
      const imageUrls = serviceDetail?.images?.map((image) => image?.url);
      setExtractFileName(imageUrls)
      const imageFileUrls = serviceDetail?.images?.map((image) => image?.file);
      setExtractFileURL(imageFileUrls)
      setProccesingTime(serviceDetail?.processingTime?.isActive);
      setShowServicePriceHome(serviceDetail?.serviceAtHome);
    }
  }, [serviceDetail]);

  const isInEditMode = location.pathname.includes('/edit');

  useEffect(() => {
    // If there is a branchId, set it as the default selected value
    if (branchId) {
      setFieldValue('branches', [branchId]);
    }
  }, [branchId]);

  useEffect(() => {
    if (branches?.length === 1) {
      setFieldValue('branches', [branches[0].id]);
    }
  }, [branches]);

  const containerStyles = {
    m: isInEditMode ? 0 : { sm: 2, md: 2, lg: 5 },
    mr: isInEditMode ? 0 : { sm: 0, md: 0, lg: 15 },
    ml: isInEditMode ? 0 : { xl: 5, lg: 0 },
    p: 2,
    lg: isInEditMode ? 8 : undefined,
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

  const onSubmit = async (values, actions) => {
    if (isInEditMode) {
      setLoading(true);
      setExtractFileName(prevItems => [...prevItems, uploadedData])
      // setExtractFileName([...values])
      updateServiceMutation({ ...values, id: id }, {
        onSuccess: () => {
          setLoading(false);
          setAlert({
            open: true,
            message: 'Service updated successfully',
            severity: 'success',
          });
          actions.resetForm();
        },
        onError: (e: any, variables: Service, context: unknown) => {
          setError(e.message);
          setLoading(false);
        }
      });
    } else {
      setLoading(true);
      createServiceMutation.mutate(values, {
        onSuccess: () => {
          setLoading(false);
          setAlert({
            open: true,
            message: 'Service added successfully',
            severity: 'success',
          });
          actions.resetForm();
        },
        onError: (e: any, variables: Service, context: unknown) => {
          setError(e.message);
          setLoading(false);
        }
      });
    }
  };

  const handlePictureDelete = (link: string) => {
    let newImagesUrls: any[] = [];
    let newImagesFile: any[] = [];
    const findValue = serviceDetail?.images;
    const foundItem = findValue?.find(item => item?.url === link);
    const foundFile = foundItem?.file
    newImagesUrls = extractFileName.filter((image) => {
      return image !== link;
    });

    newImagesFile = extractFileURL?.filter((file) => {
      return file !== foundFile;
    });
    setExtractFileURL(newImagesFile)
    setExtractFileName(newImagesUrls);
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
      code: '',
      name: '',
      description: '',
      category: '',
      duration: 15,
      price: 0,
      branches: [] as string[],
      vat: '',
      loyaltyPoint: 0,
      processingTime: {
        isActive: false,
        start: 0,
        end: 0,
      },
      bufferTime: {
        isActive: false,
        start: 0,
        end: 0,
      },
      serviceAtHome: false,
      serviceAtHomePrice: 0,
      images: [] as string[],
    },
    validationSchema: ServiceSchema,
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
    setSelectedVat(vat?.amount != null ? String(vat?.amount) : 'Select an option');
  }, [vats, values.vat]);

  useEffect(() => {
    refetch(); // Manually trigger refetch on page load or when the component mounts
  }, [refetch]);

  if (isLoading) {
    return <div>Loading...</div>; // Loading state while the data is being fetched
  }

  return (

    <>
      <ManageCategoryModal
        open={manageCategoryModal}
        onClose={() => setManageCategoryModal(false)}
        type='service'
      />
      <AddCategoryModal
        open={addCategoryModal}
        onClose={() => setAddCategoryModal(false)}
        type='service'
      />
      <EditCatModal
        open={editCategoryModal}
        onClose={() => setEditCategoryModal(false)}
        type='service'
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

      <Formik
        initialValues={extractFileName}
        enableReinitialize={true}
        onSubmit={(values) => {
          console.log("values", values);
        }}
      >
        <Grid {...containerStyles} direction='column'>
          <form onSubmit={handleSubmit} autoComplete='off'>
            <Grid item mb={3}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                  fontSize: '20px',
                }}
                mb={2}
              >
                {t('New Service')}
              </Body2>
              <Grid item xs={7} sm={7} md={12} lg={12} mb={2}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  {t('Service Code')}
                </Body2>
                <InputText
                  fullWidth
                  size='small'
                  placeholder={t('Enter your service id')}
                  id='code'
                  value={values.code}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.code && touched.code && (
                  <ErrorTitle>{errors.code}</ErrorTitle>
                )}
              </Grid>
              <Grid item xs={7} sm={7} md={12} lg={12} mb={2}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  {t('Service Name')}
                </Body2>
                <InputText
                  size='small'
                  placeholder={t('e.g. Long Cut')}
                  name='name'
                  id='name'
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.name && touched.name && (
                  <ErrorTitle>{errors.name}</ErrorTitle>
                )}
              </Grid>
              <Grid item xs={7} sm={7} md={12} lg={12} mb={2}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  {t('Description')}
                </Body2>
                <InputText
                  size='small'
                  placeholder={t('Enter your description')}
                  name='description'
                  id='description'
                  value={values.description}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.description && touched.description && (
                  <ErrorTitle>{errors.description}</ErrorTitle>
                )}
              </Grid>
              <Grid item xs={7} sm={7} md={12} lg={12} mb={2}>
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
                  // defaultValue='Select an option'
                  fullWidth
                  value={
                    categories?.data?.results?.find(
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
                    (cat: Category) => (
                      <MenuItem id={cat.id} value={cat.name}>
                        {cat.name}
                      </MenuItem>
                    )
                  )}
                </Select>
                <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
                  <AddSquare
                    style={{ cursor: 'pointer' }}
                    onClick={() => navigate(ROUTES.CATEGORY_ADD.main.href)}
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
                    onClick={() => navigate(ROUTES.CATEGORY_ADD.main.href)}
                  >
                    {t('Add Category')}
                  </Body2>
                </Box>
                {errors.category && touched.category && (
                  <ErrorTitle>{errors.category}</ErrorTitle>
                )}
              </Grid>
              <Grid item xs={7} sm={7} md={12} lg={12} mb={2}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  {t('Duration')}
                </Body2>
                <InputText
                  size='small'
                  placeholder={t('Enter Duration in min')}
                  name='duration'
                  id='duration'
                  value={values.duration}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  type='number'
                  inputProps={{
                    min: 0,
                  }}
                />
                {errors.duration && touched.duration && (
                  <ErrorTitle>{errors.duration}</ErrorTitle>
                )}
              </Grid>
              <Grid item xs={7} sm={7} md={12} lg={12} mb={2}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  {t('Price')}
                </Body2>
                <InputText
                  size='small'
                  placeholder={t('AED 35.00')}
                  name='price'
                  value={values.price}
                  id='price'
                  onChange={handleChange}
                  onBlur={handleBlur}
                  type='number'
                  inputProps={{
                    min: 0,
                  }}
                />
                {errors.price && touched.price && (
                  <ErrorTitle>{errors.price}</ErrorTitle>
                )}
              </Grid>
              <Grid item mb={2}>
                <FormControlLabel
                  control={
                    <Switch
                      name='processingTime'
                      checked={values.processingTime.isActive}
                      onChange={() => {
                        setFieldValue(
                          'processingTime.isActive',
                          !values.processingTime.isActive
                        );
                        setProccesingTime(!proccesingTime);
                      }}
                    />
                  }
                  label={t('Has processing time')}
                />
              </Grid>
              {proccesingTime ? (
                <>
                  <Grid item xs={7} sm={7} md={12} lg={12} mb={2}>
                    <Body2
                      sx={{
                        color: (theme: any) => theme.palette.text.primary,
                        fontWeight: 600,
                      }}
                      mb={1}
                    >
                      {t('Processing time')}
                    </Body2>
                    <InputText
                      size='small'
                      placeholder={t('Enter Processing Time in min')}
                      name='processingTime'
                      id='processingTime'
                      value={values.processingTime.start}
                      onChange={(e) =>
                        setFieldValue('processingTime.start', e.target.value)
                      }
                      onBlur={handleBlur}
                    />
                  </Grid>
                  <Grid item xs={7} sm={7} md={12} lg={12} mb={2}>
                    {' '}
                    <Body2
                      sx={{
                        color: (theme: any) => theme.palette.text.primary,
                        fontWeight: 600,
                      }}
                      mb={1}
                    >
                      {t('Finish time')}
                    </Body2>
                    <InputText
                      size='small'
                      placeholder={t('Enter Processing Time in min')}
                      name='processingTime'
                      id='processingTime'
                      value={values.processingTime.end}
                      onChange={(e) =>
                        setFieldValue('processingTime.end', e.target.value)
                      }
                      onBlur={handleBlur}
                    />
                  </Grid>
                </>
              ) : null}
              <Grid item mb={2}>
                <FormControlLabel
                  control={
                    <Switch
                      name='buffer time'
                      checked={values.bufferTime.isActive}
                      onChange={() => {
                        setFieldValue(
                          'bufferTime.isActive',
                          !values.bufferTime.isActive
                        );
                        setBufferingTime(!bufferTime);
                      }}
                    />
                  }
                  label={t('Has buffer time')}
                />
              </Grid>
              {bufferTime ? (
                <>
                  <Grid item xs={7} sm={7} md={12} lg={12} mb={2}>
                    <Body2
                      sx={{
                        color: (theme: any) => theme.palette.text.primary,
                        fontWeight: 600,
                      }}
                      mb={1}
                    >
                      {t('Before buffer time')}
                    </Body2>
                    <InputText
                      size='small'
                      placeholder={t('Enter Buffer Time in min')}
                      name='bufferTime'
                      id='bufferTime'
                      value={values.bufferTime.start}
                      onChange={(e) =>
                        setFieldValue('bufferTime.start', e.target.value)
                      }
                      onBlur={handleBlur}
                    />
                  </Grid>
                  <Grid item xs={7} sm={7} md={12} lg={12} mb={2}>
                    {' '}
                    <Body2
                      sx={{
                        color: (theme: any) => theme.palette.text.primary,
                        fontWeight: 600,
                      }}
                      mb={1}
                    >
                      {t('After buffer time')}
                    </Body2>
                    <InputText
                      size='small'
                      placeholder={t('Enter Buffer Time in min')}
                      name='bufferTime'
                      id='bufferTime'
                      value={values.bufferTime.end}
                      onChange={(e) =>
                        setFieldValue('bufferTime.end', e.target.value)
                      }
                      onBlur={handleBlur}
                    />
                  </Grid>
                </>
              ) : null}
              <Grid item xs={7} sm={7} md={12} lg={12} mb={2}>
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
                      (vat) => Number(vat.amount) == Number(selectedVatAmount)
                    );
                    setFieldValue('vat', selectedVat?.id as string);
                  }}
                  renderValue={(selected) => selected}
                >
                  {vats?.results?.map((vat) => (
                    <MenuItem key={vat.id} value={vat.amount}>
                      {vat.amount}
                    </MenuItem>
                  ))}
                </Select>
                {errors.vat && touched.vat && <ErrorTitle>{errors.vat}</ErrorTitle>}
              </Grid>
              <Grid item xs={7} sm={7} md={12} lg={12} mb={2}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  {t('loyalty points')}
                </Body2>
                <InputText
                  size='small'
                  placeholder={t('e.g. 10')}
                  name='loyaltyPoint'
                  id='loyaltyPoint'
                  value={values.loyaltyPoint}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  type='number'
                  inputProps={{
                    min: 0,
                  }}
                />
              </Grid>

              <Grid item xs={7} sm={7} md={12} lg={12} mb={2}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                    fontSize: '20px',
                  }}
                  mb={2}
                >
                  {t('New Service')}
                </Body2>
                {branches?.length === 1 ? (
                  <InputText
                    size='small'
                    name='branches'
                    id='branches'
                    value={branches[0]?.name}
                    onBlur={handleBlur}
                  />
                ) : (
                  <Select
                    id='branches'
                    multiple
                    onBlur={handleBlur}
                    value={values.branches || []}
                    onChange={(e) => {
                      setFieldValue('branches', e.target.value);
                    }}
                    renderValue={(selected) =>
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
                )}
                {errors.branches && touched.branches && (
                  <ErrorTitle>{errors.branches}</ErrorTitle>
                )}
              </Grid>

              <Grid item xs={7} sm={7} md={12} lg={12} mb={2}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  {t('Service Code')}
                </Body2>
                <InputText
                  size='small'
                  placeholder={t('Enter your service id')}
                  id='code'
                  value={values.code}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.code && touched.code && (
                  <ErrorTitle>{errors.code}</ErrorTitle>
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
                  {t('Service Name')}
                </Body2>
                <InputText
                  size='small'
                  placeholder={t('e.g. Long Cut')}
                  name='name'
                  id='name'
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.name && touched.name && (
                  <ErrorTitle>{errors.name}</ErrorTitle>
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
                  {t('Description')}
                </Body2>
                <InputText
                  size='small'
                  placeholder={t('Enter your description')}
                  name='description'
                  id='description'
                  value={values.description}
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
                  mb={1}
                >
                  {t('Category Name')}
                </Body2>
                <Select
                  // defaultValue='Select an option'
                  fullWidth
                  value={
                    categories?.data?.results?.find(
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
                    (cat: Category) => (
                      <MenuItem id={cat.id} value={cat.name}>
                        {cat.name}
                      </MenuItem>
                    )
                  )}
                </Select>
                <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
                  <AddSquare
                    style={{ cursor: 'pointer' }}
                    onClick={() => navigate(ROUTES.CATEGORY_ADD.main.href)}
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
                    onClick={() => setManageCategoryModal(true)}
                  >
                    {t('Manage Category')}
                  </Body2>
                </Box>
                {errors.category && touched.category && (
                  <ErrorTitle>{errors.category}</ErrorTitle>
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
                  {t('Duration')}
                </Body2>
                <InputText
                  size='small'
                  placeholder={t('Enter Duration in min')}
                  name='duration'
                  id='duration'
                  value={values.duration}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  type='number'
                  inputProps={{
                    min: 0,
                  }}
                />
                {errors.duration && touched.duration && (
                  <ErrorTitle>{errors.duration}</ErrorTitle>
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
                  {t('Price')}
                </Body2>
                <InputText
                  size='small'
                  placeholder={t('AED 35.00')}
                  name='price'
                  value={values.price}
                  id='price'
                  onChange={handleChange}
                  onBlur={handleBlur}
                  type='number'
                  inputProps={{
                    min: 0,
                  }}
                />
                {errors.price && touched.price && (
                  <ErrorTitle>{errors.price}</ErrorTitle>
                )}
              </Grid>
              <Grid item mb={2}>
                <FormControlLabel
                  control={
                    <Switch
                      name='processingTime'
                      checked={values.processingTime.isActive}
                      onChange={() => {
                        setFieldValue(
                          'processingTime.isActive',
                          !values.processingTime.isActive
                        );
                        setProccesingTime(!proccesingTime);
                      }}
                    />
                  }
                  label={t('Has processing time')}
                />
              </Grid>
              {proccesingTime ? (
                <>
                  <Grid item mb={2}>
                    <Body2
                      sx={{
                        color: (theme: any) => theme.palette.text.primary,
                        fontWeight: 600,
                      }}
                      mb={1}
                    >
                      {t('Processing time')}
                    </Body2>
                    <InputText
                      size='small'
                      placeholder={t('Enter Processing Time in min')}
                      name='processingTime'
                      id='processingTime'
                      value={values.processingTime.start}
                      onChange={(e) =>
                        setFieldValue('processingTime.start', e.target.value)
                      }
                      onBlur={handleBlur}
                    />
                  </Grid>
                  <Grid item mb={2}>
                    {' '}
                    <Body2
                      sx={{
                        color: (theme: any) => theme.palette.text.primary,
                        fontWeight: 600,
                      }}
                      mb={1}
                    >
                      {t('Finish time')}
                    </Body2>
                    <InputText
                      size='small'
                      placeholder={t('Enter Processing Time in min')}
                      name='processingTime'
                      id='processingTime'
                      value={values.processingTime.end}
                      onChange={(e) =>
                        setFieldValue('processingTime.end', e.target.value)
                      }
                      onBlur={handleBlur}
                    />
                  </Grid>
                </>
              ) : null}
              <Grid item mb={2}>
                <FormControlLabel
                  control={
                    <Switch
                      name='buffer time'
                      checked={values.bufferTime.isActive}
                      onChange={() => {
                        setFieldValue(
                          'bufferTime.isActive',
                          !values.bufferTime.isActive
                        );
                        setBufferingTime(!bufferTime);
                      }}
                    />
                  }
                  label={t('Has buffer time')}
                />
              </Grid>
              {bufferTime ? (
                <>
                  <Grid item mb={2}>
                    <Body2
                      sx={{
                        color: (theme: any) => theme.palette.text.primary,
                        fontWeight: 600,
                      }}
                      mb={1}
                    >
                      {t('Before buffer time')}
                    </Body2>
                    <InputText
                      size='small'
                      placeholder={t('Enter Buffer Time in min')}
                      name='bufferTime'
                      id='bufferTime'
                      value={values.bufferTime.start}
                      onChange={(e) =>
                        setFieldValue('bufferTime.start', e.target.value)
                      }
                      onBlur={handleBlur}
                    />
                  </Grid>
                  <Grid item mb={2}>
                    {' '}
                    <Body2
                      sx={{
                        color: (theme: any) => theme.palette.text.primary,
                        fontWeight: 600,
                      }}
                      mb={1}
                    >
                      {t('After buffer time')}
                    </Body2>
                    <InputText
                      size='small'
                      placeholder={t('Enter Buffer Time in min')}
                      name='bufferTime'
                      id='bufferTime'
                      value={values.bufferTime.end}
                      onChange={(e) =>
                        setFieldValue('bufferTime.end', e.target.value)
                      }
                      onBlur={handleBlur}
                    />
                  </Grid>
                </>
              ) : null}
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
                      (vat) => Number(vat.amount) == Number(selectedVatAmount)
                    );
                    setFieldValue('vat', selectedVat?.id as string);
                  }}
                  renderValue={(selected) => selected}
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
                  {t('loyalty points')}
                </Body2>
                <InputText
                  size='small'
                  placeholder={t('e.g. 10')}
                  name='loyaltyPoint'
                  id='loyaltyPoint'
                  value={values.loyaltyPoint}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  type='number'
                  inputProps={{
                    min: 0,
                  }}
                />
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
                {branches?.length === 1 ? (
                  <InputText
                    size='small'
                    name='branches'
                    id='branches'
                    value={branches[0]?.name}
                    onBlur={handleBlur}
                  />
                ) : (
                  <Select
                    id='branches'
                    multiple
                    onBlur={handleBlur}
                    value={values.branches || []}
                    onChange={(e) => {
                      setFieldValue('branches', e.target.value);
                    }}
                    renderValue={(selected) =>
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
                )}
                {errors.branches && touched.branches && (
                  <ErrorTitle>{errors.branches}</ErrorTitle>
                )}
              </Grid>
              <Grid item mb={2}>
                <FormControlLabel
                  control={
                    <Switch
                      name='serviceAtHome'
                      checked={values.serviceAtHome}
                      onChange={() => {
                        setFieldValue('serviceAtHome', !values.serviceAtHome);
                        setShowServicePriceHome(!showServicePriceHome);
                      }}
                    />
                  }
                  label={t('Service at home')}
                />
              </Grid>
              {showServicePriceHome && (
                <Grid item mb={2} lg={4}>
                  <Body2
                    sx={{
                      color: (theme: any) => theme.palette.text.primary,
                      fontWeight: 600,
                    }}
                    mb={1}
                  >
                    {t('Service At Home Price')}
                  </Body2>
                  <InputText
                    size='small'
                    placeholder='e.g. AED 100.00'
                    name='serviceAtHomePrice'
                    id='serviceAtHomePrice'
                    value={values.serviceAtHomePrice}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    type='number'
                    inputProps={{
                      min: 0,
                    }}
                  />
                </Grid>
              )}
              <Grid item>
                <Body2 fontSize={16} fontWeight={600}>
                  {t('Photos')}
                </Body2>
              </Grid>
              <UploadImages name='images' multiple
                branchImages={isInEditMode ? extractFileName : []}
              />
              {/* <Grid item>
              <Body2 fontSize={16} fontWeight={600}>
                {t('Profile')}
              </Body2>
            </Grid>
            <Grid mt={3}>
              <TextImageUploader setImage={(url: string) => setImageURLs([url])} />
            </Grid> */}
              <Grid container xs={7} sm={7} md={12} lg={12} mb={2} mt={2}>
                {extractFileName?.filter(item => item !== undefined).map((item, index) => (
                  <ImageFile key={index} item={item} handleDelete={handlePictureDelete} />
                ))}
              </Grid>
              <Box sx={{ display: 'flex', justifyContent: { xs: 'flex-start', sm: 'flex-end' }, gap: 2, py: 4 }}>
                <Button
                  variant='outlined'
                  onClick={() => {
                    if (isInEditMode) {
                      navigate(-1);
                    } else {
                      navigate('/en/services');
                    }
                  }}
                >
                  {t('Cancel')}
                </Button>
                <Button
                  loading={loading}
                  sx={{ px: 4 }}
                  variant='contained'
                  disabled={isSubmitting}
                  type='submit'
                >
                  {isInEditMode ? t('Save') : t('Create')}
                </Button>
              </Box>
            </Grid>
          </form>
        </Grid>
      </Formik>
    </>
  );
};

const ErrorTitle = styled('p')({
  color: 'red',
  marginTop: '6px',
});
