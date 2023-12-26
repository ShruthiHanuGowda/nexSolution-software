import { FunctionComponent } from 'react';

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  ButtonBase,
  H6,
  List,
  ListItem,
  Subtitle3,
  Typography,
} from '@flyksoft/design';
import { AngelDown, MoreDotsSvg } from '@flyksoft/icons/svg';

import { CustomerOverviewAccordionProps } from './CustomerOverviewAccordion.type';

export const CustomerOverviewAccordion: FunctionComponent<
  CustomerOverviewAccordionProps
> = (props) => {
  return (
    <Box>
      {props?.title && (
        <H6 sx={{ pl: 5, pb: 1, fontSize: '15px' }}>{props?.title}</H6>
      )}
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
          <Typography sx={{ fontSize: '14px', fontWeight: 500 }}>
            {props.accordionSummary}
          </Typography>
          <ButtonBase
            sx={{ display: 'flex', justifyContent: 'end', flex: 1, pr: 2 }}
          >
            <MoreDotsSvg />
          </ButtonBase>
        </AccordionSummary>
        <AccordionDetails
          sx={{ backgroundColor: (theme) => theme.palette.grey[100] }}
        >
          <List
            sx={{
              pt: 0,
              pb: 1,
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
              <Subtitle3 sx={{ flex: 1 }}>Email</Subtitle3>
              <Subtitle3>{props.email}</Subtitle3>
            </ListItem>
            <ListItem>
              <Subtitle3 sx={{ flex: 1 }}>Phone Number:</Subtitle3>
              <Subtitle3>{props.phoneNumber}</Subtitle3>
            </ListItem>
            <ListItem>
              <Subtitle3 sx={{ flex: 1 }}>Membership</Subtitle3>
              <Subtitle3>{props.membership}</Subtitle3>
            </ListItem>
          </List>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
};
