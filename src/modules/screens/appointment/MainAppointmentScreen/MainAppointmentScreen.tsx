import { createRef, useEffect, useState } from 'react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import { Avatar, Badge, styled } from '@mui/material';
import {
  useCreateAppointment,
  useGetAppointments,
} from 'apis/Appointment/AppointmentApi';
import { atom, useAtom, useAtomValue } from 'jotai';

import { Body2, Box } from '@flyksoft/design';

import { createEventId } from './partials/event-utils';
import {
  agendaFilterAtom,
  appointmentsFilter,
  FilterDrawer,
  selectedEmployeeAppointmentsAtom,
} from './partials/FilterDrawer';
import { NewAppointmentDrawer } from './partials/NewAppointmentDrawer';
import {
  newEntryModalAtom,
  selectedWaitlistAtom,
  WaitListDrawer,
} from './partials/WaitListDrawer';
import {
  CheckoutDrawer,
  checkoutDrawerAtom,
} from './partials/WaitListDrawer/CheckoutDrawer';
import { WaitListInfoDrawer } from './partials/WaitListDrawer/WaitListInfoDrawer';
import { NewWaitListEntryDrawer } from './NewWaitListEntryDrawer';
import { HeaderAppointment, ShowTimeBlockDrawer } from './partials';
const fakeEvents = [
  {
    id: '661f5f08795b5d972bcaa1a4',
    status: 'confirmed',
    customer: {
      name: 'Salar Arabpour',
    },
    hasNote: false,
    hasRepeating: false,
    service: 'Fire Hair cut2',
    date: '2024-04-17',
    start: '2024-04-17T10:00:00',
    end: '2024-04-17T10:10:00',
    processingTime: 10,
    finishingTime: 20,
    bufferTime: {
      start: 10,
      end: 20,
    },
  },
  {
    title: 'Meeting',
    start: '2024-04-10T10:30:00',
    end: '2024-04-10T11:30:00',
  },
  {
    title: 'Lunch',
    start: '2024-04-10T12:00:00',
  },
  {
    title: 'Conference',
    start: '2024-04-11',
    end: '2024-04-13',
  },
  {
    title: 'Party',
    start: '2024-04-12T20:00:00',
  },
];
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
export const waitlistDrawerModalAtom = atom(false);
const MainAppointmentScreen = () => {
  const checkoutDrawer = useAtomValue(checkoutDrawerAtom);

  const [calendarRefs, setCalendarRefs] = useState([]);
  const [timeBlockBox, setTimeBlockBox] = useState<boolean>(false);
  const [waitListModal, setWaitListModal] = useAtom<boolean>(
    waitlistDrawerModalAtom
  );
  const showEntry = useAtomValue(newEntryModalAtom);

  const agenda = useAtomValue(agendaFilterAtom);

  const [selectedWaitlist, setSelectedWaitlist] = useAtom(selectedWaitlistAtom);

  const [appointmentModal, setAppointmentModal] = useState(false);
  const [filterModal, setFilterModal] = useState(false);
  const [currentDate, setCurrentDate] = useState(
    new Date().toLocaleDateString()
  );
  const [currentEvents, setCurrentEvents] = useState([]);
  const [timeInfo, setTimeInfo] = useState();
  const appointmentInfo = useAtomValue(appointmentAtom);
  const selectedEmployees = useAtomValue(selectedEmployeeAppointmentsAtom);
  const [appointmentFilter, setAppointmentFilter] = useAtom(appointmentsFilter);
  console.log('appointmentInfo in main', appointmentInfo);
  const { data: appointments } = useGetAppointments(
    appointmentFilter.employeeIds,
    appointmentFilter.resourceIds,
    appointmentFilter.serviceCategoryIds,
    appointmentFilter.startDate,
    appointmentFilter.endDate
  );
  const createAppointment = useCreateAppointment();

  useEffect(() => {
    if (agenda) {
      handleListView();
    } else {
      handleViewChange('timeGridDay');
    }
  }, [agenda]);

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

  const handleListView = () => {
    calendarRefs.forEach((ref) => {
      if (ref.current) {
        const calendarApi = ref.current.getApi();
        calendarApi.changeView('listWeek');
      }
    });
  };

  const handleEvents = (events) => {
    setCurrentEvents(events);
  };

  function renderEventContentOnAgenda(eventInfo) {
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
          borderRadius: '10px',
          border: '1px solid #E0E0E0',
          boxShadow: '0px 2px 10px 0px #E0E0E066',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Avatar
            sx={{
              width: 38,
              height: 38,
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
            <Body2 sx={{ fontWeight: 500, fontSize: '12px', color: '#101010' }}>
              {eventInfo.event.title}
            </Body2>
            <Body2 sx={{ fontWeight: 400, fontSize: '10px', color: '#494454' }}>
              {startTime} - {endTime}
            </Body2>
          </Box>
        </Box>
        <Body2 sx={{ fontWeight: 500, fontSize: '12px', color: '#494454' }}>
          {/* {eventInfo.event.extendedProps.service} */}
          Manicure
        </Body2>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Badge
            sx={{
              pl: 1,
              mr: 1,
              '& .MuiBadge-badge': {
                width: '10px',
                height: '10px',
                borderRadius: '50%',
              },
            }}
            color='primary'
            overlap='circular'
            badgeContent=' '
            variant='dot'
          />
          <Body2 sx={{ fontWeight: 500, fontSize: '12px', color: '#494454' }}>
            Confirmed
          </Body2>
        </Box>
      </Box>
    );
  }
  function renderEventContent(eventInfo) {
    console.log('eventInfo', eventInfo);

    // Format the start and end times
    const startTime = eventInfo?.event?.start
      ? eventInfo?.event?.start?.toLocaleTimeString()
      : '';
    const endTime = eventInfo?.event?.end
      ? eventInfo?.event?.end?.toLocaleTimeString()
      : '';
    if (agenda) {
      return (
        <Box
          sx={{
            display: 'flex',
            p: 1,
            borderRadius: '10px',
            border: '1px solid #E0E0E0',
            boxShadow: '0px 2px 10px 0px #E0E0E066',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Avatar
              sx={{
                width: 38,
                height: 38,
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
              <Body2
                sx={{ fontWeight: 500, fontSize: '12px', color: '#101010' }}
              >
                {eventInfo.event.title}
              </Body2>
              <Body2
                sx={{ fontWeight: 400, fontSize: '10px', color: '#494454' }}
              >
                {startTime} - {endTime}
              </Body2>
            </Box>
          </Box>
          <Body2 sx={{ fontWeight: 500, fontSize: '12px', color: '#494454' }}>
            {/* {eventInfo.event.extendedProps.service} */}
            Manicure
          </Body2>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Badge
              sx={{
                pl: 1,
                mr: 1,
                '& .MuiBadge-badge': {
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                },
              }}
              color='primary'
              overlap='circular'
              badgeContent=' '
              variant='dot'
            />
            <Body2 sx={{ fontWeight: 500, fontSize: '12px', color: '#494454' }}>
              Confirmed
            </Body2>
          </Box>
        </Box>
      );
    } else
      return (
        <Box
          sx={{
            display: 'flex',
            p: 1,
          }}
        >
          <Avatar
            sx={{
              width: 17,
              height: 17,
              mr: 1,
            }}
            alt='customer'
            src={eventInfo.event.extendedProps.employeeImage}
          />
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Body2 sx={{ fontWeight: 400, fontSize: '11px' }}>
              {eventInfo?.event?.extendedProps?.customer}
            </Body2>
            <Body2 sx={{ fontWeight: 600, fontSize: '11px' }}>
              {eventInfo?.event?.extendedProps?.service}
            </Body2>
            <Body2 sx={{ fontWeight: 400, fontSize: '8px' }}>
              {startTime} - {endTime}
            </Body2>
          </Box>
        </Box>
      );
  }
  console.log('filterModal', filterModal);
  // Calculate the width of each calendar
  const calendarWidth =
    selectedEmployees.length <= 4
      ? `${100 / selectedEmployees.length}vw`
      : '25vw';
  const containerWidth =
    selectedEmployees.length <= 4 ? `calc(-318px + 100vw)` : '100vw';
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
          style={{
            display: 'flex',
            overflowX: 'auto',
            height: '2375px',
            // width: '100vw',
            // width: 'calc(100vw - 318px)',
            // width: containerWidth,
          }}
        >
          {appointmentFilter?.employeeIds?.length === 0 ? (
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
                // eventsSet={handleEvents} // called after events are initialized/added/changed/removed
                slotDuration='00:15:00'
                slotLabelInterval='01:00:00'
                allDaySlot={false}
              />
            </div>
          ) : (
            appointments?.results?.map((item, index) => {
              const events = item?.services?.map((service) => ({
                id: service.id,
                start: service.date + 'T' + service.startAt,
                end: service.date + 'T' + service.endAt,
                extendedProps: {
                  customer: service.customer.name,
                  employeeImage: item?.employee?.image,
                  service: service.service,
                },
              }));
              console.log('events', events);
              return (
                <div
                  style={{ width: '100vw' }}
                  // style={{ width: calendarWidth }}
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
                      src={item?.employee?.image}
                    />
                    <Body2 sx={{ fontSize: '16px', fontWeight: 500 }}>
                      {item?.employee?.name}
                    </Body2>
                  </Box>
                  <FullCalendar
                    ref={calendarRefs[index]}
                    plugins={[
                      dayGridPlugin,
                      timeGridPlugin,
                      interactionPlugin,
                      listPlugin,
                    ]}
                    editable={true}
                    selectable={true}
                    selectMirror={true}
                    dayMaxEvents={true}
                    headerToolbar={false}
                    height='100%'
                    select={handleDateSelect}
                    eventContent={renderEventContent} // custom render function
                    eventClick={handleEventClick}
                    // eventsSet={handleEvents} // called after events are initialized/added/changed/removed
                    slotDuration='00:15:00'
                    slotLabelInterval='01:00:00'
                    allDaySlot={false}
                    events={events}
                    initialView={'timeGridDay'}
                  />
                </div>
              );
            })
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
      {selectedWaitlist && (
        <WaitListInfoDrawer onClose={() => setSelectedWaitlist(false)} />
      )}
      {filterModal && <FilterDrawer onClose={() => setFilterModal(false)} />}
      {showEntry && <NewWaitListEntryDrawer />}
      {checkoutDrawer && <CheckoutDrawer />}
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
  .fc-list-event-time,
  .fc-list-event-graphic {
    display: none;
  }
  .fc-list-day-side-text {
    font-size: 12px;
    font-family: 'Quicksand';
    font-weight: 500;
  }
  .fc-theme-standard td,
  .fc-theme-standard th {
    /* border: unset; */
  }
  .fc-list-event {
    height: unset;
  }
  .fc-timegrid-slot {
    background-color: #f7f7f9;
  }
`;
