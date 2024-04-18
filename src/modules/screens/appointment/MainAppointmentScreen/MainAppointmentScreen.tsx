import { useState } from 'react';
import { formatDate } from '@fullcalendar/core';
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

import { Box } from '@flyksoft/design';

import { createEventId, INITIAL_EVENTS } from './partials/event-utils';
import { NewAppointmentDrawer } from './partials/NewAppointmentDrawer';
import { ShowTimeBlockDrawer } from './partials';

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
  // const [timeBox, setTimeBox] = useState<TimeBoxType>(null);
  const [timeBlockBox, setTimeBlockBox] = useState<boolean>(false);

  const [appointmentModal, setAppointmentModal] = useState(false);

  const [weekendsVisible, setWeekendsVisible] = useState(true);
  const [currentEvents, setCurrentEvents] = useState([]);
  const [timeInfo, setTimeInfo] = useState();
  const appointmentInfo = useAtomValue(appointmentAtom);
  const [initialEvent, setInitialEvent] = useState();

  const { data: appointments } = useGetAppointments({
    employeeIds: ['65cca4ffeb2348638dd596d0'],
    startDate: '2024-04-01',
    endDate: '2024-04-20',
  });
  const createAppointment = useCreateAppointment();

  const handleWeekendsToggle = () => {
    setWeekendsVisible(!weekendsVisible);
  };
  console.log('currentEvents', appointmentModal, currentEvents);
  console.log('appointmentInfo', appointmentInfo);
  console.log('INITIAL_EVENTS', INITIAL_EVENTS);

  // const init = {
  //   appointments?.results?.services?.map((service)=> {
  //  id: service?.id,
  //                   title: 'Event 1',
  //                   start: '2024-04-18',
  //                   customer: 'Customer 1',
  //                   service: 'Service 1',
  //   })
  // }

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

  function renderSidebar() {
    return (
      <div className='demo-app-sidebar'>
        <div className='demo-app-sidebar-section'>
          <h2>Instructions</h2>
          <ul>
            <li>Select dates and you will be prompted to create a new event</li>
            <li>Drag, drop, and resize events</li>
            <li>Click an event to delete it</li>
          </ul>
        </div>
        <div className='demo-app-sidebar-section'>
          <label>
            <input
              type='checkbox'
              checked={weekendsVisible}
              onChange={handleWeekendsToggle}
            ></input>
            toggle weekends
          </label>
        </div>
        <div className='demo-app-sidebar-section'>
          <h2>All Events ({currentEvents.length})</h2>
          <ul>{currentEvents.map(renderSidebarEvent)}</ul>
        </div>
      </div>
    );
  }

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

  function renderSidebarEvent(event) {
    return (
      <li key={event.id}>
        <b>
          {formatDate(event.start, {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}
        </b>
        <i>{event.title}</i>
      </li>
    );
  }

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
        <Box
          sx={{
            display: 'flex',
            minHeight: '100%',
            fontSize: '14px',
          }}
        >
          {/* {renderSidebar()} */}
          <Box
            sx={{
              flexGrow: '1',
              padding: '3em',
            }}
          >
            <StyleWrapper>
              <FullCalendar
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                headerToolbar={{
                  left: 'prev,next today',
                  center: 'title',
                  right: 'dayGridMonth,timeGridWeek,timeGridDay',
                }}
                initialView='dayGridMonth'
                editable={true}
                selectable={true}
                selectMirror={true}
                dayMaxEvents={true}
                weekends={weekendsVisible}
                // initialEvents={INITIAL_EVENTS} // alternatively, use the `events` setting to fetch from a feed
                initialEvents={[
                  {
                    id: '1',
                    title: 'Event 1',
                    start: '2024-04-17',
                    customer: 'Customer 1',
                    service: 'Service 1',
                  },
                  {
                    id: '2',
                    title: 'Event 2',
                    start: '2024-04-18T01:00:00',
                    end: '2024-04-18T02:00:00',
                    customer: 'Customer 2',
                    service: 'Service 2',
                  },
                  {
                    id: '3',
                    title: 'Event 3',
                    start: '2024-04-19T01:00:00',
                    end: '2024-04-19T02:00:00',
                    customer: 'Customer 3',
                    service: 'Service 3',
                  },
                  // more events...
                ]}
                select={handleDateSelect}
                eventContent={renderEventContent} // custom render function
                eventClick={handleEventClick}
                eventsSet={handleEvents} // called after events are initialized/added/changed/removed
                /* you can update a remote database when these fire:
          eventAdd={function(){}}
          eventChange={function(){}}
          eventRemove={function(){}}
          */
                slotDuration='01:00:00'
                slotLabelInterval='01:00:00'
              />
            </StyleWrapper>
          </Box>
        </Box>
        {/* <HeaderAppointment /> */}
        {/* <CalenderAppointmentOneDay timeBox={timeBox} setTimeBox={setTimeBox} /> */}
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
    </>
  );
};

export default MainAppointmentScreen;

const StyleWrapper = styled(Box)`
  .fc-timegrid-slot {
    height: 95px;
  }
`;
