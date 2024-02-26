/* eslint-disable @typescript-eslint/ban-ts-comment */
import { useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { useMediaQuery, useTheme } from '@mui/material';

import {
  Box,
  Button,
  ButtonBase,
  H6,
  InputText,
  MenuItem,
  Select,
  Body2,
  Grid,
} from '@flyksoft/design/components';
import { AddSvg, DocumentUpload } from '@flyksoft/icons/svg';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';
import RadioGroup from '@mui/material/RadioGroup';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';

export const TimeLineEntryForm = () => {
  const theme = useTheme();
  const isMatch = useMediaQuery(theme.breakpoints.down('lg'));
  const [files, setFiles] = useState([]);
  const [date, setDate] = useState('');
  const [type, setType] = useState('');

  function handleAddressChange(event: React.ChangeEvent<HTMLInputElement>) {
    setType((event.target as HTMLInputElement).value);
  }
  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      'image/*': [],
    },
    onDrop: (acceptedFiles) => {
      // @ts-ignore
      setFiles((prev) => [
        ...prev,
        ...acceptedFiles.map((file) =>
          Object.assign(file, {
            preview: URL.createObjectURL(file),
          })
        ),
      ]);
    },
  });

  const thumbs = files.map((file) => (
    <Box
      sx={{
        display: 'inline-flex',
        borderRadius: 2,
        border: (theme) => `2px solid ${theme.palette.grey[400]}`,
        marginBottom: 3,
        marginRight: 2,
        width: 160,
        height: 94,
        padding: 1,
        boxSizing: 'border-box',
        justifyContent: 'space-between',
      }}
      // @ts-ignore
      key={file.name}
    >
      <Box
        sx={{
          display: 'flex',
          minWidth: 0,
          overflow: 'hidden',
        }}
      >
        <Box
          component='img'
          // @ts-ignore
          src={file.preview}
          sx={{
            display: 'block',
            width: '104px',
            height: '78px',
            objectFit: 'cover',
            borderRadius: (theme) => theme.spacing(0.5),
          }}
          // Revoke data uri after image is loaded
          onLoad={() => {
            // @ts-ignore
            URL.revokeObjectURL(file.preview);
          }}
        />
      </Box>
      <ButtonBase
        onClick={() => setFiles((prev) => prev.filter((f) => f !== file))}
      >
        <DeleteSvg />
      </ButtonBase>
    </Box>
  ));

  useEffect(() => {
    // Make sure to revoke the data uris to avoid memory leaks, will run on unmount
    // @ts-ignore
    return () => files.forEach((file) => URL.revokeObjectURL(file.preview));
  }, []);

  return (
    <>
      <Box
        sx={{
          mt: { lg: 5, xs: 2 },
          backgroundColor: (theme) => theme.palette.background.paper,
          py: 2,
          px: { lg: 4, xs: 2 },
          display: 'grid',
          gap: { lg: 2, xs: 0.5 },
          borderRadius: (theme) => theme.spacing(1.3),
          boxShadow: (theme) => theme.shadows[15],
        }}
      >
        <Body2 fontSize={16} fontWeight={600}>
          Note
        </Body2>
        <Grid container>
          <Grid item lg={3.5} mr={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Date
            </Body2>
            <Select
              onChange={(value) => {
                setDate(value);
              }}
              defaultValue='2/10/2024'
              fullWidth
            >
              {[
                { value: '2/10/2024', lable: '2/10/2024' },
                { value: '3/10/2024', lable: '3/10/2024' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid item lg={3.5} mr={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Duration(minutes)
            </Body2>
            <InputText size='small' placeholder='e.g. 30 min' />
          </Grid>
          <Grid item lg={3.5} mr={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Employee
            </Body2>
            <Select
              onChange={(value) => {
                setDate(value);
              }}
              defaultValue='Select employee'
              fullWidth
            >
              {[
                { value: '2/10/2024', lable: '2/10/2024' },
                { value: '3/10/2024', lable: '3/10/2024' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
        </Grid>
        <Grid container>
          <RadioGroup
            aria-labelledby='demo-controlled-radio-buttons-group'
            name='controlled-radio-buttons-group'
            value={type}
            onChange={handleAddressChange}
            sx={{
              display: 'flex',
              flexDirection: 'row',
              width: '100%',
              '.MuiFormControlLabel-root': {
                marginRight: 2,
                marginLeft: -0.5,
              },
            }}
          >
            <FormControlLabel
              value={'Allergy'}
              control={<Radio />}
              label='Allergy'
              onChange={handleAddressChange}
            />

            <FormControlLabel
              value={'Formula'}
              control={<Radio />}
              label='Formula'
              onChange={handleAddressChange}
            />
            <FormControlLabel
              value={'General'}
              control={<Radio />}
              label='General'
              onChange={handleAddressChange}
            />
            <FormControlLabel
              value={'Pop-Up Notes'}
              control={<Radio />}
              label='Pop-Up Notes'
              onChange={handleAddressChange}
            />
          </RadioGroup>
        </Grid>
        <InputText
          placeholder='Write on entry....'
          multiline
          rows={!isMatch ? 4 : 2}
        />
        <div>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              flexWrap: 'wrap',
              marginTop: 2,
            }}
          >
            {thumbs}
          </Box>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'end',
              alignItems: 'start',
            }}
          >
            <Button variant='contained' startIcon={<AddSvg />}>
              Add
            </Button>
          </Box>
        </div>
      </Box>
    </>
  );
};
