/* eslint-disable @typescript-eslint/ban-ts-comment */
import { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useParams } from 'react-router-dom';
import {
  Autocomplete,
  styled,
  TextField,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import RadioGroup from '@mui/material/RadioGroup';
import { DatePicker } from '@mui/x-date-pickers';
import { useAddTimeLine } from 'apis/Customer/customerApi';
import { useGetEmployeesSearch } from 'apis/Service/serviceApis';
import dayjs from 'dayjs';
import { atom } from 'jotai';

import {
  Body2,
  Box,
  Button,
  Grid,
  InputText,
} from '@flyksoft/design/components';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { AddSvg } from '@flyksoft/icons/svg';
import {
  initialTimeLine,
  TimeLine,
} from '@flyksoft/modules/screens/customer/types';

export const timelineAtom = atom();
export const TimeLineEntryForm = () => {
  const theme = useTheme();
  const isMatch = useMediaQuery(theme.breakpoints.down('lg'));
  const [files, setFiles] = useState([]);
  const [timeLine, setTimeLine] = useState<TimeLine>(initialTimeLine);
  const [employeeQuery, setEmployeeQuery] = useState('');
  // const currentTimeline = useAtomValue(timelineAtom);
  const { data: searchEmployee } = useGetEmployeesSearch(
    employeeQuery,
    BRANCH_ID
  );
  const { id } = useParams();
  const addTimeLine = useAddTimeLine(BRANCH_ID, id);

  // useEffect(() => {
  //   if (currentTimeline?.id) {
  //     setTimeLine({
  //       ...timeLine,
  //       note: currentTimeline?.note,
  //       // date: currentTimeline?.date,
  //       duration: 0,
  //       category: currentTimeline?.category,
  //       employee: currentTimeline?.employee,
  //     });
  //   }
  // }, [currentTimeline]);

  function handleAddressChange(event: React.ChangeEvent<HTMLInputElement>) {
    // setType((event.target as HTMLInputElement).value);
    setTimeLine({
      ...timeLine,
      category: (event.target as HTMLInputElement).value,
    });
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

  const employeesList =
    searchEmployee?.results?.map((employee) => ({
      label: employee.name,
      id: employee.id,
    })) || [];

  // const thumbs = files.map((file) => (
  //   <Box
  //     sx={{
  //       display: 'inline-flex',
  //       borderRadius: 2,
  //       border: (theme) => `2px solid ${theme.palette.grey[400]}`,
  //       marginBottom: 3,
  //       marginRight: 2,
  //       width: 160,
  //       height: 94,
  //       padding: 1,
  //       boxSizing: 'border-box',
  //       justifyContent: 'space-between',
  //     }}
  //     // @ts-ignore
  //     key={file.name}
  //   >
  //     <Box
  //       sx={{
  //         display: 'flex',
  //         minWidth: 0,
  //         overflow: 'hidden',
  //       }}
  //     >
  //       <Box
  //         component='img'
  //         // @ts-ignore
  //         src={file.preview}
  //         sx={{
  //           display: 'block',
  //           width: '104px',
  //           height: '78px',
  //           objectFit: 'cover',
  //           borderRadius: (theme) => theme.spacing(0.5),
  //         }}
  //         // Revoke data uri after image is loaded
  //         onLoad={() => {
  //           // @ts-ignore
  //           URL.revokeObjectURL(file.preview);
  //         }}
  //       />
  //     </Box>
  //     <ButtonBase
  //       onClick={() => setFiles((prev) => prev.filter((f) => f !== file))}
  //     >
  //       <DeleteSvg />
  //     </ButtonBase>
  //   </Box>
  // ));

  // useEffect(() => {
  //   // Make sure to revoke the data uris to avoid memory leaks, will run on unmount
  //   // @ts-ignore
  //   return () => files.forEach((file) => URL.revokeObjectURL(file.preview));
  // }, []);

  const handleAdd = () => {
    addTimeLine(timeLine);
  };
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
            <StyledDatePicker
              value={timeLine?.date}
              onChange={(date) => {
                setTimeLine({
                  ...timeLine,
                  date: dayjs(date).format('YYYY-MM-DD'),
                });
              }}
              renderInput={(params) => <TextField {...params} />}
            />
          </Grid>
          {/* <Grid item lg={3.5} mr={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Duration(minutes)
            </Body2>
            <InputText
              size='small'
              type='number'
              placeholder='e.g. 30 min'
              value={timeLine?.duration}
              onChange={(e) => {
                setTimeLine({
                  ...timeLine,
                  duration: Number(e.target.value),
                });
              }}
            />
          </Grid> */}
          <Grid item lg={3.5} mr={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Note by
            </Body2>
            <Autocomplete
              disablePortal
              value={employeeQuery}
              value={
                employeesList.find(
                  (employee) => employee.id === timeLine?.employee
                )?.label
              }
              id='combo-box-demo'
              options={employeesList}
              sx={{
                pl: { lg: 5, xs: 4 },
                alignContent: 'center',
                '&.MuiAutocomplete-root': {
                  paddingLeft: 0,
                },
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
              }}
              onChange={(event, newValue) => {
                if (newValue) {
                  // Set the id of the selected employee to hadAppointmentWith state
                  setTimeLine({
                    ...timeLine,
                    employee: newValue.id,
                  });
                }
              }}
              renderInput={(params) => (
                <InputText
                  {...params}
                  value={employeeQuery}
                  onChange={(e) => {
                    setEmployeeQuery(e.target.value);
                    // setHadAppointmentWith(e.target.value);
                  }}
                  placeholder='Note by ...'
                  sx={{
                    '& .MuiAutocomplete-endAdornment': {
                      display: 'none',
                    },
                  }}
                />
              )}
            />
          </Grid>
        </Grid>
        <Grid container>
          <RadioGroup
            aria-labelledby='demo-controlled-radio-buttons-group'
            name='controlled-radio-buttons-group'
            value={timeLine?.category}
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
              value={'allergy'}
              control={<Radio />}
              label='Allergy'
              onChange={handleAddressChange}
            />

            <FormControlLabel
              value={'formula'}
              control={<Radio />}
              label='Formula'
              onChange={handleAddressChange}
            />
            <FormControlLabel
              value={'general'}
              control={<Radio />}
              label='General'
              onChange={handleAddressChange}
            />
            <FormControlLabel
              value={'popup'}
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
          value={timeLine?.note}
          onChange={(e) =>
            setTimeLine({
              ...timeLine,
              note: e.target.value,
            })
          }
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
            {/* {thumbs} */}
          </Box>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'end',
              alignItems: 'start',
            }}
          >
            <Button
              variant='contained'
              startIcon={<AddSvg />}
              onClick={handleAdd}
            >
              Add
            </Button>
          </Box>
        </div>
      </Box>
    </>
  );
};

const StyledDatePicker = styled(DatePicker)({
  '& .MuiInputBase-root input': {
    padding: '8px',
  },
  '& .MuiButtonBase-root': {
    padding: '4px',
  },
});
