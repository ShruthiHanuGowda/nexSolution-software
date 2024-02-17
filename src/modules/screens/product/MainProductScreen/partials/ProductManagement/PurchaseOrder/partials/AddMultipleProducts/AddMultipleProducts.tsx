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
  Radio,
} from '@flyksoft/design/components';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { CloseSvg } from '@flyksoft/icons/svg';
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
            width: 600,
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
            {'Add Multiple Products'}
          </Typography>
          <Grid mt={2} container justifyContent='space-around'>
            <Grid
              item
              lg={12}
              sx={{ justifyContent: 'center', alignItems: 'center' }}
            >
              <Grid item mb={2} ml={12} mt={2} lg={8}>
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
              <Grid item mb={2} ml={12} lg={8}>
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
              <Box mb={2} mt={4} ml={13}>
                <FormControlLabel
                  value='All products'
                  control={<Radio />}
                  label='All products'
                />
                <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                  Add all products for the selected category and brand
                </Body2>
              </Box>
              <Box mb={10} mt={4} ml={13}>
                <FormControlLabel
                  value='Use desired quantity'
                  control={<Radio />}
                  label='Use desired quantity'
                />
                <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                  Add all products that are below their specified desired
                  quantity on hand
                </Body2>
              </Box>
            </Grid>
            <Grid
              item
              sx={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-between',
                width: '80%',
              }}
            >
              <Button
                mr={1}
                sx={{ px: 5 }}
                variant='outlined'
                onClick={() => console.log()}
              >
                Cancel
              </Button>
              <Button
                sx={{ borderRadius: '10px !important' }}
                variant='contained'
                onClick={() => console.log()}
              >
                {'Add products'}
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Fade>
    </Modal>
  );
};
