import { Dispatch, SetStateAction } from 'react';

import { Body1, Box } from '@flyksoft/design/components';

import { TimeBoxType } from '../../MainAppointmentScreen';

import { EmployeesList } from './partials';

const hours = Array.from(Array.from(Array(24).keys())).map((h) => {
  const hour = h + 1;
  if (hour + 1 <= 12) return hour + 'AM';
  return hour + 'PM';
});

type CalenderAppointmentOneDayProps = {
  setTimeBox: Dispatch<SetStateAction<TimeBoxType>>;
  timeBox: TimeBoxType;
};

export const CalenderAppointmentOneDay = (
  props: CalenderAppointmentOneDayProps
) => {
  const employees = [
    {
      key: '1',
      name: 'Saniya-V',
      avatar: '',
    },
    {
      key: '1',
      name: 'Tini-Mose',
      avatar: '',
    },
    {
      key: '1',
      name: 'Tina-sam',
      avatar: '',
    },
    {
      key: '1',
      name: 'Maria-Ela',
      avatar: '',
    },
  ];

  return (
    <Box
      sx={{
        height: 'auto',
      }}
    >
      <Box
        sx={{ display: 'flex', justifyContent: 'space-around', pb: 2, pt: 3 }}
      >
        {employees.map((i) => (
          <Box key={i.key}>
            <EmployeesList {...i} />
          </Box>
        ))}
      </Box>

      <Box
        sx={{
          display: 'flex',
          borderTop: (theme) => `1px solid ${theme.palette.grey[400]}`,
          justifyContent: 'space-between',
          borderBottom: (theme) => `1px solid ${theme.palette.grey[400]}`,
          minWidth: '100%',
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateRows: `repeat(${hours.length} , auto)`,
            minWidth: '100%',
          }}
        >
          {hours.map((h) => (
            <Box
              key={h}
              sx={{
                minWidth: '100%',
                display: 'flex',
                alignItems: 'flex-start',
                borderBottom: (theme) => `1px solid ${theme.palette.grey[300]}`,
              }}
            >
              <Body1
                sx={{
                  pr: 2.5,
                  minWidth: 70,
                  maxWidth: 70,
                  pl: 1,
                  borderRight: (theme) =>
                    `1px solid ${theme.palette.grey[300]}`,
                  height: '100%',
                }}
              >
                {h}
              </Body1>
              {props.timeBox ? (
                <Box
                  sx={{
                    position: 'absolute',
                    top: props.timeBox.y,
                    left: props.timeBox.x,
                    height: ((props.timeBox.minutes * 4) / 60) * 24,
                    width: '21%',
                    borderRadius: (theme) => theme.spacing(0.5),
                    border: (theme) => `1px solid ${theme.palette.grey[600]}`,
                    background:
                      'repeating-linear-gradient(124deg,#DEDDE0, #DEDDE0 10px, #E9E8EA 12px, #E9E8EA 17px);',
                  }}
                ></Box>
              ) : null}
              {employees.map((i) => (
                <Box
                  onClick={(_event) => {
                    console.log(_event);
                    props.setTimeBox({
                      x: (_event.target as HTMLElement).offsetLeft,
                      y: (_event.target as HTMLElement).offsetTop,
                      minutes: 60,
                    });
                  }}
                  key={i.key}
                  sx={{
                    display: 'grid',
                    gridTemplateRows: 'repeat(4, 24px)',
                    borderRight: (theme) =>
                      `1px solid ${theme.palette.grey[300]}`,
                    width: '100%',
                    '& div:nth-last-child(1)': {
                      borderBottom: 'none',
                    },
                  }}
                >
                  {Array.from(Array(4).keys()).map((i) => (
                    <Box
                      sx={{
                        borderBottom: (theme) =>
                          `1px solid ${theme.palette.grey[300]}`,
                        width: '100%',
                      }}
                      key={i}
                    ></Box>
                  ))}
                </Box>
              ))}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};
