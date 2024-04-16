import { useState } from 'react';
import { formatDate } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import { useCreateAppointment } from 'apis/Appointment/AppointmentApi';

import { Box } from '@flyksoft/design';

import { createEventId, INITIAL_EVENTS } from './partials/event-utils';
import { NewAppointmentDrawer } from './partials/NewAppointmentDrawer';
import { ShowTimeBlockDrawer } from './partials';

export type TimeBoxType = {
  x: number;
  y: number;
  minutes: number;
} | null;

const MainAppointmentScreen = () => {
  // const [timeBox, setTimeBox] = useState<TimeBoxType>(null);
  const [timeBlockBox, setTimeBlockBox] = useState<boolean>(false);

  const [appointmentModal, setAppointmentModal] = useState(false);

  const [weekendsVisible, setWeekendsVisible] = useState(true);
  const [currentEvents, setCurrentEvents] = useState([]);
  const [timeInfo, setTimeInfo] = useState();

  const createAppointment = useCreateAppointment();

  const handleWeekendsToggle = () => {
    setWeekendsVisible(!weekendsVisible);
  };
  console.log('appointmentModal', appointmentModal);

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
    return (
      <>
        <b>{eventInfo.timeText}</b>
        <i>{eventInfo.event.title}</i>
      </>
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
              initialEvents={INITIAL_EVENTS} // alternatively, use the `events` setting to fetch from a feed
              select={handleDateSelect}
              eventContent={renderEventContent} // custom render function
              eventClick={handleEventClick}
              eventsSet={handleEvents} // called after events are initialized/added/changed/removed
              /* you can update a remote database when these fire:
          eventAdd={function(){}}
          eventChange={function(){}}
          eventRemove={function(){}}
          */
            />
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
