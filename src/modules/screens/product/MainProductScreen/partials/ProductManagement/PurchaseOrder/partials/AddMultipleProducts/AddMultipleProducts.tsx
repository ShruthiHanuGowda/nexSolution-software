import React from 'react';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import {
  Box,
  Modal,
  Grid,
  Select,
  Body2,
  MenuItem,
  FormControlLabel,
  Divider,
  Radio,
} from '@flyksoft/design/components';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { CloseSvg } from '@flyksoft/icons/svg';
import { AddProductModalTable } from './AddProductModalTable/AddProductModalTable';

interface MyComponentProps {
  open: boolean;
  onClose: () => void;
}

export const AddMultipleProductModal: React.FunctionComponent<
  MyComponentProps
> = ({ open, onClose }) => {
  return (
    <Modal
      aria-labelledby='transition-modal-title'
      aria-describedby='transition-modal-description'
      open={open}
      onClose={() => onClose()}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 500,
        },
      }}
    >
      <Fade in={open}>
        <Box
          sx={{
            position: 'absolute' as 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 800,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            borderRadius: (theme: any) => theme.spacing(2.5),
            border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          }}
        >
          <Grid
            sx={{ position: 'absolute', top: '1rem', right: '1rem' }}
            onClick={() => onClose()}
          >
            <CloseSvg
              style={{ width: '30px', height: '30px', cursor: 'pointer' }}
            />
          </Grid>
          <Typography
            mt={1}
            id='transition-modal-title'
            variant='h6'
            component='h2'
            fontSize={20}
            fontWeight={600}
          >
            {'Add Product'}
          </Typography>
          <Grid mt={2} container justifyContent='space-around'>
            <Grid
              item
              lg={12}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Grid item mr={1} lg={8}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  Category
                </Body2>
                <Select
                  onChange={(value) => {
                    console.log(value);
                  }}
                  defaultValue='All categories'
                  fullWidth
                >
                  {[
                    { value: 15, lable: 'cat A' },
                    { value: 30, lable: 'cat B' },
                    { value: 45, lable: 'cat C' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
                  ))}
                </Select>
              </Grid>
              <Grid item lg={8}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  Brand Names
                </Body2>
                <Select
                  onChange={(value) => {
                    console.log(value);
                  }}
                  defaultValue='All brands'
                  fullWidth
                >
                  {[
                    { value: 15, lable: 'Brand A' },
                    { value: 30, lable: 'Brand B' },
                    { value: 45, lable: 'Brand C' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
                  ))}
                </Select>
              </Grid>
            </Grid>
            <Grid item lg={12} mt={4}>
              <AddProductModalTable />
            </Grid>
            <Grid item lg={12} mb={2} mt={6}>
              <Divider />
            </Grid>
            <Grid
              item
              sx={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
              }}
            >
              <Button
                mr={2}
                sx={{ mr: 1 }}
                variant='outlined'
                onClick={() => console.log()}
              >
                Cancel
              </Button>
              <Button
                ml={2}
                sx={{ borderRadius: '10px !important' }}
                variant='contained'
                onClick={() => console.log()}
              >
                {'create'}
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Fade>
    </Modal>
  );
};
