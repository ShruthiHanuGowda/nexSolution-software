import { createRef, useEffect, useState } from 'react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import { Avatar, styled } from '@mui/material';
import {
  useCreateAppointment,
  useGetAppointments,
} from 'apis/Appointment/AppointmentApi';
import { atom, useAtomValue } from 'jotai';

import { Body2, Box } from '@flyksoft/design';

import { createEventId } from './partials/event-utils';
import {
  FilterDrawer,
  selectedEmployeeAppointmentsAtom,
} from './partials/FilterDrawer';
import { NewAppointmentDrawer } from './partials/NewAppointmentDrawer';
import { WaitListDrawer } from './partials/WaitListDrawer';
import { HeaderAppointment, ShowTimeBlockDrawer } from './partials';

const employees = [
  {
    id: 1,
    name: 'Employee 1',
    appointments: [
      {
        title: 'Appointment 1',
        start: '2024-04-19T09:00:00',
        end: '2024-04-19T10:00:00',
      },
      {
        title: 'Appointment 2',
        start: '2024-04-19T11:00:00',
        end: '2024-04-19T12:00:00',
      },
    ],
  },
  {
    id: 2,
    name: 'Employee 2',
    appointments: [
      {
        title: 'Appointment 1',
        start: '2024-04-19T09:30:00',
        end: '2024-04-19T10:30:00',
      },
      {
        title: 'Appointment 2',
        start: '2024-04-19T13:00:00',
        end: '2024-04-19T14:00:00',
      },
    ],
  },
  {
    id: 3,
    name: 'Employee 3',
    appointments: [
      {
        title: 'Appointment 1',
        start: '2024-04-19T10:00:00',
        end: '2024-04-19T11:00:00',
      },
      {
        title: 'Appointment 2',
        start: '2024-04-19T14:00:00',
        end: '2024-04-19T15:00:00',
      },
    ],
  },
  {
    id: 4,
    name: 'Employee 4',
    appointments: [
      {
        title: 'Appointment 1',
        start: '2024-04-19T10:30:00',
        end: '2024-04-19T11:30:00',
      },
      {
        title: 'Appointment 2',
        start: '2024-04-19T15:00:00',
        end: '2024-04-19T16:00:00',
      },
    ],
  },
];
export type TimeBoxType = {
  x: number;
  y: number;
  minutes: number;
} | null;

interface Customer {
  label: string;
  id: string;
}
interface Service {
  label: string;
  id: string;
}
export interface Appointment {
  customer: Customer;
  service: Service;
}
const initialAppointment = {
  customer: {
    label: '',
    id: '',
  },
  service: {
    label: '',
    id: '',
  },
};

export const appointmentAtom = atom<Appointment>(initialAppointment);
const MainAppointmentScreen = () => {
  const [calendarRefs, setCalendarRefs] = useState([]);
  const [timeBlockBox, setTimeBlockBox] = useState<boolean>(false);
  const [waitListModal, setWaitListModal] = useState<boolean>(false);

  const [appointmentModal, setAppointmentModal] = useState(false);
  const [filterModal, setFilterModal] = useState(false);
  const [currentDate, setCurrentDate] = useState(
    new Date().toLocaleDateString()
  );
  const [currentEvents, setCurrentEvents] = useState([]);
  const [timeInfo, setTimeInfo] = useState();
  const appointmentInfo = useAtomValue(appointmentAtom);
  const selectedEmployees = useAtomValue(selectedEmployeeAppointmentsAtom);

  const { data: appointments } = useGetAppointments({
    employeeIds: ['65cca4ffeb2348638dd596d0'],
    startDate: '2024-04-01',
    endDate: '2024-04-20',
  });
  const createAppointment = useCreateAppointment();

  useEffect(() => {
    setCalendarRefs((refs) =>
      Array(employees.length)
        .fill()
        .map((_, i) => refs[i] || createRef())
    );
  }, []);
  const handleViewChange = (viewName) => {
    calendarRefs.forEach((ref) => {
      if (ref.current) {
        const calendarApi = ref.current.getApi();
        calendarApi.changeView(viewName);
      }
    });
  };

  const handleTodayClick = () => {
    calendarRefs.forEach((ref) => {
      if (ref.current) {
        const calendarApi = ref.current.getApi();
        calendarApi.today();
        setCurrentDate(calendarApi.getDate().toLocaleDateString());
      }
    });
  };

  const handlePrevClick = () => {
    calendarRefs.forEach((ref) => {
      if (ref.current) {
        const calendarApi = ref.current.getApi();
        calendarApi.prev();
        setCurrentDate(calendarApi.getDate().toLocaleDateString());
      }
    });
  };

  const handleNextClick = () => {
    calendarRefs.forEach((ref) => {
      if (ref.current) {
        const calendarApi = ref.current.getApi();
        calendarApi.next();
        setCurrentDate(calendarApi.getDate().toLocaleDateString());
      }
    });
  };

  const handleDateSelect = (selectInfo) => {
    setTimeInfo(selectInfo);
    setAppointmentModal(true);
    // const title = prompt('Please enter a new title for your event');
    console.log('sssss', selectInfo, appointmentModal);
    const title = 'test';
    const calendarApi = selectInfo.view.calendar;

    calendarApi.unselect(); // clear date selection

    if (title) {
      calendarApi.addEvent({
        id: createEventId(),
        title,
        customer: appointmentInfo.customer.label,
        service: appointmentInfo.service.label,
        start: selectInfo.startStr,
        end: selectInfo.endStr,
        allDay: selectInfo.allDay,
      });
    }
  };

  const handleEventClick = (clickInfo) => {
    if (
      confirm(
        `Are you sure you want to delete the event '${clickInfo.event.title}'`
      )
    ) {
      clickInfo.event.remove();
    }
  };

  const handleEvents = (events) => {
    setCurrentEvents(events);
  };

  function renderEventContent(eventInfo) {
    console.log('eventInfo', eventInfo);

    // Format the start and end times
    const startTime = eventInfo.event.start
      ? eventInfo.event.start.toLocaleTimeString()
      : '';
    const endTime = eventInfo.event.end
      ? eventInfo.event.end.toLocaleTimeString()
      : '';

    return (
      <Box
        sx={{
          display: 'flex',
          p: 1,
        }}
      >
        <Avatar
          sx={{
            width: 25,
            height: 25,
            mr: 1,
          }}
          alt='customer'
        />
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <p>{eventInfo.event.title}</p>
          <p>{eventInfo.event.extendedProps.customer}</p>
          <p>{eventInfo.event.extendedProps.service}</p>
          <p>
            {startTime} - {endTime}
          </p>
        </Box>
      </Box>
    );
  }
  console.log('filterModal', filterModal);
  return (
    <>
      <Box
        sx={{
          ml: 5,
          mr: 3,
          boxShadow: (theme) => theme.shadows[9],
          backgroundColor: (theme) => theme.palette.grey[100],
          borderRadius: (theme) => theme.spacing(3.5),
          border: (theme) => `1px solid ${theme.palette.grey[300]}`,
          position: 'relative',
          overflow: 'auto',
          height: 'calc(100vh - 120px)',
        }}
      >
        <HeaderAppointment
          handleViewChange={handleViewChange}
          handleTodayClick={handleTodayClick}
          handlePrevClick={handlePrevClick}
          handleNextClick={handleNextClick}
          currentDate={currentDate}
          onWaitListClick={() => setWaitListModal(true)}
          onFilterClick={() => setFilterModal(true)}
        />

        <StyleWrapper
          style={{ display: 'flex', overflowX: 'scroll', height: '2375px' }}
        >
          {selectedEmployees?.length === 0 ? (
            <div
              style={{ width: '100vw' }}
              // className={index !== 0 ? 'hide-axis' : ''}
            >
              <FullCalendar
                // ref={calendarRefs[index]}
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                editable={true}
                selectable={true}
                selectMirror={true}
                dayMaxEvents={true}
                initialView='timeGridDay'
                // events={employee.appointments}
                headerToolbar={false}
                height='100%'
                select={handleDateSelect}
                eventContent={renderEventContent} // custom render function
                eventClick={handleEventClick}
                eventsSet={handleEvents} // called after events are initialized/added/changed/removed
                slotDuration='00:15:00'
                slotLabelInterval='01:00:00'
                allDaySlot={false}
              />
            </div>
          ) : (
            selectedEmployees.map((employee, index) => (
              // <Box sx={{ display: 'flex', flexDirection: 'column' }}>

              <div
                style={{ width: '100vw' }}
                className={index !== 0 ? 'hide-axis' : ''}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 2,
                  }}
                >
                  <Avatar
                    sx={{
                      width: 36,
                      height: 36,
                      mr: 1,
                    }}
                    alt='customer'
                  />
                  <Body2 sx={{ fontSize: '16px', fontWeight: 600 }}>
                    {employee?.label}
                  </Body2>
                </Box>
                <FullCalendar
                  ref={calendarRefs[index]}
                  plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                  editable={true}
                  selectable={true}
                  selectMirror={true}
                  dayMaxEvents={true}
                  initialView='timeGridDay'
                  // events={employee.appointments}
                  headerToolbar={false}
                  height='100%'
                  select={handleDateSelect}
                  eventContent={renderEventContent} // custom render function
                  eventClick={handleEventClick}
                  eventsSet={handleEvents} // called after events are initialized/added/changed/removed
                  slotDuration='00:15:00'
                  slotLabelInterval='01:00:00'
                  allDaySlot={false}
                />
              </div>
              // </Box>
            ))
          )}
        </StyleWrapper>
      </Box>
      {appointmentModal && (
        <NewAppointmentDrawer
          onClose={() => setAppointmentModal(false)}
          timeInfo={timeInfo}
        />
      )}

      {timeBlockBox && (
        <ShowTimeBlockDrawer onClose={() => setTimeBlockBox(false)} />
      )}
      {waitListModal && (
        <WaitListDrawer onClose={() => setWaitListModal(false)} />
      )}
      {filterModal && <FilterDrawer onClose={() => setFilterModal(false)} />}
    </>
  );
};

export default MainAppointmentScreen;

const StyleWrapper = styled(Box)`
  .fc-event {
    height: 95px;
  }
  .hide-axis .fc-timegrid-slot-label {
    display: none;
  }
  .fc .fc-today {
    background-color: red;
  }
`;
