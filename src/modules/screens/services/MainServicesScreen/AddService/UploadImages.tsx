import { Grid, Stack } from '@mui/material';
import { useUploadImages } from 'apis/File/fileApi';
import { useFormikContext } from 'formik';
import { ChangeEvent, FunctionComponent, useContext, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { TFile } from 'types/common';

import { UploadFile } from '@flyksoft/icons/svg/common/UploadFile';
import { ImageFile } from '@flyksoft/modules/screens/product/MainProductScreen/AddProduct/partials';

import { AppContext } from '@flyksoft/app/App';
import { Body2 } from '../dataDisplay';

/***
 * @argument name: will use it as formik field
 */

interface Props {
  name: string;
  multiple?: boolean;
  title?: string;
  branchImages?: TFile[];
}

const UploadImages: FunctionComponent<Props> = ({
  name,
  multiple,
  title = 'Upload image(s)',
  branchImages = [],
}) => {
  console.log("am i here")
  const { t } = useTranslation();
  const { mutateAsync: uploadFile, data, error, isLoading: uploadingFiles } = useUploadImages();
  const { extractFileName, setExtractFileName, extractFileURL, setExtractFileURL }: any = useContext(AppContext);
  const formik = useFormikContext();
  const hiddenFileInput = useRef<HTMLInputElement>(null);
  const handleSelectImage = () => {
    hiddenFileInput.current?.click();
  };

  const fieldValue = useMemo(
    () =>
      multiple
        ? (formik.values as any)?.[name] as TFile[]
        : (formik.values as any)?.[name] as TFile,
    [formik.values]
  );

  async function onImageChange(e: ChangeEvent<HTMLInputElement>) {
    if (e.target.files) {
      try {
        // Upload the files
        const res = await uploadFile([...e.target.files]) as { results: TFile[] };

        if (res?.results && Array.isArray(res.results)) {
          // Extract file names into an array
          const newFileNames = res?.results
            .map(file => file?.url)
            .filter(Boolean);

          const newURLNames = res?.results
            .map(file => file?.file)
            .filter(Boolean);

          setExtractFileName(prevFiles => {
            const updatedFiles = [...prevFiles, ...newFileNames];
            return updatedFiles; // Return the new state
          });

          setExtractFileURL(prevFiles => {
            const updatedFiles = [...prevFiles, ...newURLNames];
            return updatedFiles; // Return the new state
          })
          if (multiple) {
            const currentValue = Array.isArray(fieldValue) ? fieldValue : [];
            formik.setFieldValue(name, [...currentValue, ...res.results]);
          } else {
            formik.setFieldValue(name, res.results[0]);
          }
        }
      } catch (error) {
        console.error('File upload failed', error);
      }
    }
  }

  const handlePictureDelete = (link: TFile) => {
    // Remove the file from Formik field value
    if (Array.isArray(fieldValue)) {
      const updatedImages = fieldValue.filter((image) => image !== link);
      formik.setFieldValue(name, updatedImages);
      setExtractFileName(updatedImages);
    } else {
      formik.setFieldValue(name, undefined);
    }
  };

  return (
    <Stack direction='column'>
      <Grid item mt={4} sx={{ display: 'flex', justifyContent: 'row' }}>
        <UploadFile
          sx={{
            p: 0,
            m: 0,
            mr: 1,
            cursor: 'pointer',
          }}
          onClick={handleSelectImage}
        />
        <Body2
          onClick={handleSelectImage}
          sx={{ color: '#5546A0', cursor: 'pointer' }}
        >
          {t(title)}
        </Body2>
        <input
          disabled={uploadingFiles}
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
        {Array.isArray(fieldValue)
          ? fieldValue?.map((item, i) => (
            <ImageFile key={i} item={item} handleDelete={handlePictureDelete} />
          ))
          : !!fieldValue && <ImageFile item={fieldValue} handleDelete={handlePictureDelete} />}
      </Grid>
    </Stack>
  );
};

export default UploadImages;