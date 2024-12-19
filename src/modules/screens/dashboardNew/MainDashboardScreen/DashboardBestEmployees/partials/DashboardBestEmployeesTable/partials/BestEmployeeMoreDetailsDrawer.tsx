import { FunctionComponent } from 'react';

import {
  Avatar,
  Body2,
  Box,
  Button,
  ButtonBase,
  Drawer,
  H4,
  List,
  Rating,
  Subtitle2
} from '@flyksoft/design';
import {
  BagSvg,
  CalenderSvg,
  ClockSvg,
  CloseSvg,
  EditSvg,
  EmptyStarSvg,
  FillStarSvg,
  LocationSvg,
  MessageSvg,
  PhoneSvg
} from '@flyksoft/icons/svg';

import { ROUTES } from '@flyksoft/routes/router';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';
import { BestEmployeMoreDetailsDraweList } from './BestEmployeMoreDetailsDraweList';
import { BestEmployeeMoreDetailsDrawerProps } from './BestEmployeeMoreDetailsDrawer.type';

export const BestEmployeeMoreDetailsDrawer: FunctionComponent<
  BestEmployeeMoreDetailsDrawerProps
> = (props) => {
  const navigate = useNavigate();
  const list = () => (
    <Box sx={{ width: { lg: '500px', xs: '100%' } }} role='presentation'>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          p: { lg: 4, xs: 3 },
          pb: {
            lg: 8,
            xs: 3,
          },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            gap: 3,
          }}
        >
          <ButtonBase onClick={props.onClose}>
            <CloseSvg />
          </ButtonBase>
          <Subtitle2>View</Subtitle2>
        </Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'end',
            pt: { lg: 5, xs: 4 },
          }}
        >
          <Avatar
            sx={{
              width: {
                lg: '151px',
                xs: '95px',
              },
              height: {
                lg: '151px',
                xs: '95px',
              },
            }}
            alt='Remy Sharp'
            src={props.data?.image}
          />
          <Button
            sx={{
              color: (theme) => theme.palette.primary.main + 'important',
              boxShadow: (theme) => theme.shadows[11] + 'important',
              borderRadius: '15px !important',
              borderColor: '#E0E0E0 !important',
              backgroundColor: (theme) =>
                theme.palette.common.white + 'important',
            }}
            variant='outlined'
            startIcon={<EditSvg />}
            onClick={() => navigate(ROUTES.EMPLOYEES_INFO.main.href + '/' + props.data?.id)}
          >
            Edit
          </Button>
        </Box>
        <H4
          sx={{
            fontSize: { lg: 24, xs: 20 },
            pb: { lg: 3, xs: 2 },
            pt: { lg: 4, xs: 2 },
            fontWeight: 600,
          }}
        >
          {props.data?.name}
        </H4>
        <Body2
          sx={{
            fontWeight: 400,
            fontSize: { lg: 14, xs: 12 },
            color: (theme) => theme.palette.text.secondary,
          }}
        >
          Service Employee(static)
        </Body2>
      </Box>
      <List>
        <BestEmployeMoreDetailsDraweList
          title={dayjs(props.data?.createdAt).format("LL")}
          icon={<CalenderSvg />}
        />
        <BestEmployeMoreDetailsDraweList
          title={dayjs(props.data?.hoursOfWork).format('hh:mm')}
          icon={<ClockSvg />}
        />

        <BestEmployeMoreDetailsDraweList
          title={props.data?.servicesDone}
          icon={<BagSvg />}
        />

        <BestEmployeMoreDetailsDraweList
          title={props.data?.email}
          icon={<MessageSvg />}
        />

        {props.data?.phone.prefix && props.data?.phone.number && <BestEmployeMoreDetailsDraweList
          title={String(props.data?.phone.prefix) + ' ' + String(props.data?.phone.number)}
          icon={<PhoneSvg />}
        />}
        <BestEmployeMoreDetailsDraweList
          title={'Dubai, Sheikh Mohammed bin Rashid Blvd (static)'}
          icon={<LocationSvg />}
        />
        <BestEmployeMoreDetailsDraweList
          title={
            <Rating
              name='simple-controlled'
              value={5}
              icon={<FillStarSvg fontSize='inherit' />}
              emptyIcon={<EmptyStarSvg fontSize='inherit' />}
              precision={0.5}
              readOnly
            />
          }
          icon={
            <EmptyStarSvg
              sx={{
                '& path': { stroke: (theme) => theme.palette.text.secondary },
              }}
            />
          }
        />
      </List>
    </Box>
  );
  return (
    <>

      <Drawer anchor='right' open={props.open} onClose={props.onClose} sx={{
        '& .MuiModal-backdrop': {
          opacity: ".5 !important"
        }
      }}>
        {list()}

      </Drawer>

    </>
  );
};
