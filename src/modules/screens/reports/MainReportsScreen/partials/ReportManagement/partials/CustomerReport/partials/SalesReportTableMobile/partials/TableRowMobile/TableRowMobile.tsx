import { useNavigate } from 'react-router-dom';

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  List,
  ListItem,
  Subtitle3,
  Typography,
} from '@flyksoft/design';
import { AngelDown } from '@flyksoft/icons/svg';
import { ROUTES } from '@flyksoft/routes/router';

export const TableRowMobile = () => {
  const navigate = useNavigate();

  return (
    <Box>
      <Accordion
        sx={{
          '& .Mui-expanded': {
            backgroundColor: (theme) => theme.palette.grey[100],
          },
        }}
      >
        <AccordionSummary
          expandIcon={<AngelDown />}
          aria-controls='panel1a-content'
          id='panel1a-header'
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              flex: 1,
              pr: 2,
              py: 0.8,
            }}
          >
            <Typography sx={{ fontSize: '14px', fontWeight: 500 }}>
              summarys
            </Typography>
          </Box>
        </AccordionSummary>
        <AccordionDetails
          onClick={() => navigate(ROUTES.CUSTOMER_DETAILS.main.href)}
          sx={{
            backgroundColor: (theme) => theme.palette.grey[100],
            cursor: 'pointer',
          }}
        >
          <List
            sx={{
              pt: 0,
              '& li': {
                pl: 5,
                gap: 2,
                pb: 0,
              },
              '& span': {
                fontWeight: 500,
              },
            }}
          >
            <ListItem>
              <Subtitle3 sx={{ flex: 1 }}>Services</Subtitle3>
              <Subtitle3>Services1111</Subtitle3>
            </ListItem>
            <ListItem>
              <Subtitle3 sx={{ flex: 1 }}>Service Sales</Subtitle3>
              <Subtitle3>Service Sales22222</Subtitle3>
            </ListItem>
            <ListItem>
              <Subtitle3 sx={{ flex: 1 }}>Products</Subtitle3>
              <Subtitle3>Products3333</Subtitle3>
            </ListItem>
            <ListItem>
              <Subtitle3 sx={{ flex: 1 }}>Product Sales</Subtitle3>
              <Subtitle3>Product Sales4444</Subtitle3>
            </ListItem>
            <ListItem>
              <Subtitle3 sx={{ flex: 1 }}>Total</Subtitle3>
              <Subtitle3>Total55545</Subtitle3>
            </ListItem>
          </List>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
};
