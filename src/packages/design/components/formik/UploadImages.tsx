import { Grid, Stack } from '@mui/material';
import { useUploadImages } from 'apis/File/fileApi';
import { useFormikContext } from 'formik';
import { ChangeEvent, FunctionComponent, useContext, useEffect, useMemo, useRef } from 'react';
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
  branchImages = [], // Default to an empty array if not provided
}) => {
  const { t } = useTranslation();
  const { mutateAsync: uploadFile, data, error, isLoading: uploadingFiles } = useUploadImages();
  const { extractFileName, setExtractFileName, }: any = useContext(AppContext);
  // console.log("uploadFile", extractFileName)
  const formik = useFormikContext();
  const hiddenFileInput = useRef<HTMLInputElement>(null);
  const handleSelectImage = () => {
    hiddenFileInput.current?.click();
  };
  const fieldValue = useMemo(
    () =>
      multiple
        ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ((formik.values as any)?.[name] as TFile[])
        : // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ((formik.values as any)?.[name] as TFile),
    [formik.values]
  );

  console.log("branchImages", branchImages)

  // Effect to sync branchImages with Formik if the field value is empty (edit mode)
  useEffect(() => {
    if (branchImages.length > 0 && !Array.isArray(fieldValue) && !fieldValue) {
      formik.setFieldValue(name, branchImages); // Only set if fieldValue is not an array and is empty
    }
  }, [branchImages, fieldValue, formik, name]);

  async function onImageChange(e: ChangeEvent<HTMLInputElement>) {
    if (e.target.files) {
      const res = (await uploadFile([...e.target.files])) as {
        results: TFile[];
      };
      if (res) {
        const newFileNames = Array.isArray(res.results)
          ? res.results.map(file => file.file).filter(Boolean).join(', ')
          : '';
        setExtractFileName(newFileNames); // Save extracted file names to state
        if (multiple) {
          formik.setFieldValue(name, [
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            ...((fieldValue as any[]) ?? []),
            ...res.results,
          ]);
        } else {
          formik.setFieldValue(name, res.results[0]);
        }
      }
    }
  }

  const handlePictureDelete = (link: TFile) => {
    if (Array.isArray(fieldValue)) {
      formik.setFieldValue(
        name,
        fieldValue?.filter((i) => i.url !== link.url) || []
      );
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
            <ImageFile
              key={i}
              item={item}
              handleDelete={handlePictureDelete}
            />
          ))
          : !!fieldValue && (
            <ImageFile
              item={fieldValue as TFile}
              handleDelete={handlePictureDelete}
            />
          )}
      </Grid>
    </Stack>
  );
};

export default UploadImages;
