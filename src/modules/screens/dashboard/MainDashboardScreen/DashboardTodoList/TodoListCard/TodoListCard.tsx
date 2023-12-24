import { FunctionComponent } from 'react';

import { Body2, Box, Subtitle2, Subtitle3 } from '@flyksoft/design/components';
import { MoreDotsSvg } from '@flyksoft/icons/index';

import { TodoListCardProps } from './TodoListCard.type';

export const TodoListCard: FunctionComponent<TodoListCardProps> = (props) => {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 3,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          color: (theme) => theme.palette.primary.main,
        }}
      >
        <Subtitle2>{props?.day}</Subtitle2>
        <Subtitle3>{props?.month}</Subtitle3>
      </Box>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          py: { lg: 1.35, xs: 1.2 },
          pl: { lg: 4, xs: 2 },
          pr: { lg: 3, xs: 2 },
          borderRadius: (theme) => theme.spacing(2.5),
          boxShadow: (theme) => theme.shadows[12],
          backgroundColor: (theme) => theme.palette.grey['A100'],
          border: (theme) => `2px solid ${theme.palette.grey[50]}`,
          transition: 'all .2s ease',
          '&:hover': {
            backgroundColor: 'rgba(85, 70, 160, 0.20)',
            boxShadow: (theme) => theme.shadows[13],
          },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <Body2
            sx={{
              color: (theme) => theme.palette.text.primary,
              fontWeight: '400',
              fontSize: { xs: 12, lg: 14 },
            }}
          >
            {props.title}
          </Body2>
          <MoreDotsSvg />
        </Box>
        <Subtitle3
          sx={{
            fontWeight: '300',
            fontSize: { xs: 10, lg: 12 },
          }}
        >
          {props.status}
        </Subtitle3>
      </Box>
    </Box>
  );
};
