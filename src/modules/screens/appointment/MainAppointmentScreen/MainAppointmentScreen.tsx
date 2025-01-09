/* eslint-disable no-unsafe-optional-chaining */
import { Body2, Box, openLeftSidebarAtom } from '@flyksoft/design';
import { languageAtom } from '@flyksoft/design/components/layout/TopHeader/partials';
import { AwardSvg, EditSvg } from '@flyksoft/icons/svg';
import { RepeateSvg } from '@flyksoft/icons/svg/common/RepeateSvg';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { EventClickArg } from '@fullcalendar/core/index.js';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin, { EventResizeDoneArg } from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import { Avatar, Badge, styled } from '@mui/material';
import { GetAppointmentsResponse, useGetAppointments, useUpdateAppointmentDuration } from 'apis/Appointment/AppointmentApi';
import { useGetEmployeesSearch } from 'apis/Service/serviceApis';
import { useGetSchedilingOptionsQuery } from 'apis/settings/CalendarAndAppointments/Branch/BranchApi';
import dayjs from 'dayjs';
import {
  calcDifferentHoursHeight,
  convertToDateString,
  get24HourTimeFromISOString,
} from 'helpers/date';
import { atom, useAtom, useAtomValue, useSetAtom } from 'jotai';
import { DateTime } from 'luxon';
import { createRef, RefObject, useEffect, useState } from 'react';
import './appointment.css';
import { NewWaitListEntryDrawer } from './NewWaitListEntryDrawer';
import { HeaderAppointment, ShowTimeBlockDrawer } from './partials';
import {
  AppointmentEditDrawer,
  appointmentEditDrawerAtom,
} from './partials/AppointmentEditDrawer';
import {
  AppointmentInfoDrawer,
  appointmentInfoDrawerAtom,
} from './partials/AppointmentInfoDrawer';
import CustomerAvatar from './partials/CustomerAvatar';
import {
  CustomerDetailDrawer,
  CustomerDetailDrawerAtom,
} from './partials/CustomerDetailDrawer';
import {
  agendaFilterAtom,
  appointmentsFilter,
  FilterDrawer,
  selectedCategoriesItemsAtom,
  selectedEmployeeItemsAtom,
} from './partials/FilterDrawer';
import {
  finalCheckoutAtom,
  FinalCheckoutDrawer,
} from './partials/FinalCheckoutDrawer';
import { NewAppointmentDrawer } from './partials/NewAppointmentDrawer';
import { IAppointmentCustomer } from './partials/NewAppointmentDrawer/SearchShowCustomerAppointment';
import { NotifyMoveCustomerModal } from './partials/NotifyMoveCustomerModal';
import {
  initialPaymentInfo,
  paymentAtom,
  PaymentDrawer,
  paymentDrawerAtom,
} from './partials/PaymentDrawer';
import { SetTimeWarningServiceModal } from './partials/SetTimeWarningServiceModal';
import {
  SingleCheckoutDrawer,
  singleCheckoutDrawerAtom,
} from './partials/SingleCheckoutDrawer';
import {
  TimeBlockDrawer,
  timeBlockDrawerAtom,
} from './partials/TimeBlockDrawer';
import {
  TimeBlockInfoDrawer,
  timeBlockInfoDrawerAtom,
} from './partials/TimeBlockInfoDrawer';
import {
  newEntryModalAtom,
  selectedWaitlistAtom,
  WaitListDrawer,
} from './partials/WaitListDrawer';
import {
  CheckoutDrawer,
  checkoutDrawerAtom,
} from './partials/WaitListDrawer/CheckoutDrawer';
import {
  CheckoutDrawerReopen,
  checkoutReopenDrawerAtom,
} from './partials/WaitListDrawer/CheckoutDrawerReopen';
import { WaitListInfoDrawer } from './partials/WaitListDrawer/WaitListInfoDrawer';
import { WorkingHourNotifyModal } from './partials/WorkingHourNotifyModal';
// import 'tippy.js/dist/tippy.css'; // optional for styling

export type TimeBoxType = {
  x: number;
  y: number;
  minutes: number;
} | null;


interface Service {
  id?: string;
  category: string;
  label: string;
  service: string;
  price: number;
  duration: number;
  employee: any;
  startAt: string;
}
export interface Appointment {
  customer?: IAppointmentCustomer;
  services?: Service[];
}

export interface IAppointmentPreview {
  customerImage?: string,
  customerName?: string,
  startAt: string,
  endAt: string,
  serviceName: string,
  employeeId: string,
  serviceId?: string,
  isBlock?: boolean,
}

export const appointmentAtom = atom<Appointment>({});
export const appointmentPreviewsAtom = atom<IAppointmentPreview[]>([]);
export const waitlistDrawerModalAtom = atom(false);
export const appintmentTimeAtom = atom<any>({});
export const newAppintmentTimeAtom = atom(false);
export const conflictTimeModalAtom = atom(false);

// export const selectedCalenderApiAtom = atom();
const MainAppointmentScreen = () => {
  const lang = useAtomValue(languageAtom);
  const [openMoveModal, setOpenMoveModal] = useState({
    open: false,
    appointmentId: '',
    employeeId: '',
    date: '',
    startAt: '',
  });
  const setAppointmentInfo = useSetAtom(appointmentAtom);
  const openLeftSidebar = useAtomValue(openLeftSidebarAtom);
  const updateAppointmentDuration = useUpdateAppointmentDuration();
  const [openWorkingHourModal, setOpenWorkingHourModal] = useState(false);
  const setPaymentInfo = useSetAtom(paymentAtom);
  const singleCheckoutDrawer = useAtomValue(singleCheckoutDrawerAtom);
  const timeBlockDrawer = useAtomValue(timeBlockDrawerAtom);
  const [appointmentPreview, setAppointmentPreview] = useAtom(appointmentPreviewsAtom);
  const [timeBlockInfoDrawer, setTimeBlockInfoDrawer] = useAtom(
    timeBlockInfoDrawerAtom
  );

  const selectedEmployeeItems = useAtomValue(selectedEmployeeItemsAtom);
  const selectedCatItems = useAtomValue(selectedCategoriesItemsAtom);
  const [finalCheckout, setFinalCheckout] = useAtom(finalCheckoutAtom);

  const [currentView, setCurrentView] = useState('timeGridDay');
  const checkoutDrawer = useAtomValue(checkoutDrawerAtom);
  const checkoutReopenDrawer = useAtomValue(checkoutReopenDrawerAtom);

  const [paymentDrawer, setPaymentDrawer] = useAtom(paymentDrawerAtom);
  const customerDetailDrawer = useAtomValue(CustomerDetailDrawerAtom);
  const [calendarRefs, setCalendarRefs] = useState<RefObject<FullCalendar>[]>([]);

  const [timeBlockBox, setTimeBlockBox] = useState<boolean>(false);
  const [conflictTimeModal, setConflictTimeModal] = useAtom(conflictTimeModalAtom);
  const [waitListModal, setWaitListModal] = useAtom<boolean>(
    waitlistDrawerModalAtom
  );
  const showEntry = useAtomValue(newEntryModalAtom);

  const agenda = useAtomValue(agendaFilterAtom);
  const [appointmentInfoDrawer, setAppointmentInfoDrawer] = useAtom(
    appointmentInfoDrawerAtom
  );
  const [selectedWaitlist, setSelectedWaitlist] = useAtom(selectedWaitlistAtom);
  const [appointmentFilter, setAppointmentFilter] = useAtom(appointmentsFilter);
  const [appointmentEditDrawer, setAppointmentEditDrawer] = useAtom(
    appointmentEditDrawerAtom
  );
  const [appointmentModal, setAppointmentModal] = useAtom(
    newAppintmentTimeAtom
  );
  const [filterModal, setFilterModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(
    dayjs(new Date().toDateString())
  );
  const setTimeInfo = useSetAtom(appintmentTimeAtom);
  const [employees, setEmployees] = useState<GetAppointmentsResponse['results'][0]['employee'][]>([]);
  const { data: searchEmployee } = useGetEmployeesSearch(' ');
  const {
    data: schedulingOptions,
  } = useGetSchedilingOptionsQuery();

  const { data: appointments, isLoading } = useGetAppointments(
    appointmentFilter.employeeIds,
    appointmentFilter.resourceIds,
    appointmentFilter.employeeCategoryIds,
    appointmentFilter.startDate,
    appointmentFilter.endDate
  );


  useEffect(() => {
    // Add a delay before calling updateSize
    const timer = setTimeout(() => {
      calendarRefs.forEach((ref) => {
        if (ref.current) {
          const calendarApi = ref.current.getApi();
          calendarApi.updateSize();
        }
      });
    }, 200); // Adjust the delay as needed

    // Clear the timer when the component unmounts
    return () => clearTimeout(timer);
  }, [openLeftSidebar]);
  useEffect(() => {
    if (appointments) {
      const employees = appointments?.results?.map((item) => item.employee);
      if (appointmentFilter?.employeeIds?.length !== 0) {
        setEmployees(employees);

      }
    }
    setAppointmentPreview([]);
  }, [appointments]);

  useEffect(() => {
    if (agenda) {
      handleListView();
    } else {
      handleViewChange('timeGridDay');
    }
  }, [agenda]);
  useEffect(() => {
    if (searchEmployee) {
      setAppointmentFilter((prevFilter) => ({
        ...prevFilter,
        employeeIds: selectedEmployeeItems.map(
          (item) =>
            item.id ||
            searchEmployee.results?.slice(0, 1).map((employee) => employee.id)[0]
        ),
        employeeCategoryIds: selectedCatItems?.map((item) => item.id),
      }));
    }
  }, [searchEmployee]);
  useEffect(() => {
    if ((appointments?.results?.length ?? 0) > 0 && selectedEmployeeItems) {
      const newEmployees = appointments?.results?.map((item) => item?.employee);
      if (newEmployees?.length) {
        setEmployees(newEmployees);

      }
    }
  }, [appointments, selectedEmployeeItems]);

  useEffect(() => {
    setCalendarRefs((refs) =>
      employees.map((_, i) => refs[i] || createRef())
    );
  }, [employees]);

  useEffect(() => {
    calendarRefs.forEach((ref) => {
      if (ref.current) {
        const calendarApi = ref.current.getApi();
        calendarApi.changeView(currentView);
      }
    });
  }, [currentView]);

  useEffect(() => {
    if (selectedDate && selectedDate.isValid()) {
      // Convert selectedDate to local time zone
      const localSelectedDate = convertToDateString(selectedDate.toDate().toISOString());

      calendarRefs.forEach((ref) => {
        if (ref.current) {
          const calendarApi = ref.current.getApi();
          calendarApi.gotoDate(localSelectedDate);
        }
      });
    } else {
      console.error('Invalid selectedDate:', selectedDate);
    }
  }, [selectedDate]);

  const handleViewChange = (viewName) => {
    setCurrentView(viewName);
    calendarRefs.forEach((ref) => {
      if (ref.current) {
        const calendarApi = ref.current.getApi();
        calendarApi.changeView(viewName);
      }
    });
  };
  const handleSelectAppointment = () => {
    setAppointmentEditDrawer('');
    setAppointmentInfoDrawer('');
    setTimeBlockInfoDrawer('');
    setAppointmentModal(true);
  };
  const handleTodayClick = () => {
    calendarRefs.forEach((ref) => {
      if (ref.current) {
        const calendarApi = ref.current.getApi();
        calendarApi.today();
        setSelectedDate(dayjs(calendarApi.getDate().toISOString()));
      }
    });
  };

  const handlePrevClick = () => {
    setSelectedDate((prevSelectedDate) => {
      let newSelectedDate = dayjs(prevSelectedDate);
      calendarRefs.forEach((ref) => {
        if (ref.current) {
          const calendarApi = ref.current.getApi();
          calendarApi.prev();
          newSelectedDate = dayjs(calendarApi.getDate().toISOString());
        }
      });

      return newSelectedDate;
    });
  };

  const handleNextClick = () => {
    setSelectedDate((prevSelectedDate) => {
      let newSelectedDate = dayjs(prevSelectedDate);
      calendarRefs.forEach((ref) => {
        if (ref.current) {
          const calendarApi = ref.current.getApi();
          calendarApi.next();
          newSelectedDate = dayjs(calendarApi.getDate().toISOString());
        }
      });
      return newSelectedDate;
    });
  };

  const handleDateSelect = (selectInfo, employeeId) => {
    setTimeInfo({
      time: selectInfo,
      employee: employeeId,
    });

    // Find the employee's working hours
    const employee = appointments?.results?.find(
      (item) => item?.employee?.id === employeeId
    );
    const workingHours = employee?.employee?.workingHours || [];


    setAppointmentPreview([
      {
        startAt: selectInfo.startStr,
        endAt: DateTime.fromISO(selectInfo.startStr).plus({ minutes: 30 }).toISO() ?? selectInfo.endStr,
        serviceName: "New Appointment",
        employeeId: employeeId,
      }
    ]);
    // Check if the selected time falls within the working hours
    const selectedStart = new Date(selectInfo.startStr);
    const selectedEnd = new Date(selectInfo.endStr);
    let isInWorkingHours = false;

    for (const wh of workingHours) {
      const workingDate = new Date(wh.date);

      if (
        workingDate.toISOString()?.split('T')[0] ===
        selectedStart.toISOString()?.split('T')[0]
      ) {
        if (wh.isNotWorking) {
          isInWorkingHours = false;
          break;
        }
        for (const time of wh.times) {
          const workingStart = new Date(
            `${workingDate.toISOString()?.split('T')[0]}T${time.startAt}`
          );
          const workingEnd = new Date(
            `${workingDate.toISOString()?.split('T')[0]}T${time.endAt}`
          );
          if (selectedStart >= workingStart && selectedEnd <= workingEnd) {
            isInWorkingHours = true;
            break;
          }
        }
      }
      if (isInWorkingHours) {
        break;
      }
    }

    if (!isInWorkingHours) {
      setOpenWorkingHourModal(true);
    } else {
      handleSelectAppointment();
    }
  };

  const handleEventClick = (clickInfo: EventClickArg) => {
    setTimeInfo({
      time: '',
      employee: clickInfo.event.extendedProps.employeeId,
    });
    setAppointmentInfo({});
    setAppointmentModal(false);
    setAppointmentEditDrawer('');
    setPaymentDrawer('');
    setPaymentInfo(initialPaymentInfo);
    setFinalCheckout('');
    if (clickInfo.event.extendedProps.block && clickInfo.event.extendedProps.eventId != "preview") {
      setTimeBlockInfoDrawer(clickInfo.event.extendedProps.eventId);
    } else if (clickInfo.event.extendedProps.eventId != "preview") {
      setAppointmentInfoDrawer(clickInfo.event.extendedProps.eventId);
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
  function renderEventContent(eventInfo) {
    // const isWorkingHour = eventInfo.event.extendedProps.workingHour === false;

    const isWorkingHour1 = eventInfo.event.extendedProps.workingHour === false;

    // If it's a working hour event (background), don't render any content
    if (isWorkingHour1) {
      return null;
    }

    // Format the start and end times
    const startTime = eventInfo?.event?.start
      ? new Date(`1970/01/01 ${eventInfo?.event?.start?.toLocaleTimeString()}`)
      : new Date();
    const endTime = eventInfo?.event?.end
      ? new Date(`1970/01/01 ${eventInfo?.event?.end?.toLocaleTimeString()}`)
      : new Date();
    // Calculate the duration in minutes
    const duration = (endTime.getTime() - startTime.getTime()) / (1000 * 60);
    const isWorkingHour = eventInfo.event.display === 'inverse-background';

    // Skip rendering content for working hour events
    if (isWorkingHour) {
      return null;
    }
    const view = eventInfo.view.type;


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
            overflow: 'hidden',
            pointerEvents: eventInfo?.event?.extendedProps?.eventId == "preview" ? "none" : "all"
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
                {startTime.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}{' '}
                -{' '}
                {endTime.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </Body2>
            </Box>
          </Box>
          <Body2 sx={{ fontWeight: 500, fontSize: '12px', color: '#494454' }}>
            {eventInfo.event.extendedProps.service}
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
                  backgroundColor:
                    eventInfo.event.extendedProps.status === 'confirmed'
                      ? '#5546A0'
                      : eventInfo.event.extendedProps.status === 'inService'
                        ? '#EB5F8C'
                        : eventInfo.event.extendedProps.status === 'completed'
                          ? '#00674B'
                          : '#494454',
                },
              }}
              overlap='circular'
              badgeContent=' '
              variant='dot'
            />
            <Body2 sx={{ fontWeight: 500, fontSize: '12px', color: '#494454' }}>
              {/* Confirmed */}
              {eventInfo.event.extendedProps.status}
            </Body2>
          </Box>
        </Box>
      );
    } else if (view === 'dayGridMonth') {
      return (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#E0DDEE',
            border: '1px solid #5546A0',
            width: '37px',
            height: '37px',
            borderRadius: '50%',
            overflow: 'hidden',
            pointerEvents: eventInfo?.event?.extendedProps?.eventId == "preview" ? "none" : "all"
          }}
        >

          {!eventInfo.event.extendedProps.block && (
            <Avatar
              sx={{
                width: 24,
                height: 24,
              }}
              alt='customer'
              src={eventInfo.event.extendedProps.customerImage}
            />
          )}
        </Box>
      );
    } else if (view === 'timeGridWeek') {
      return (
        <>

          {appointmentFilter?.employeeIds?.length !== 1 ? (
            <Box
              sx={{
                display: 'flex',
                px: '4px',
                pt: '1px',
                overflow: 'hidden',
                pointerEvents: eventInfo?.event?.extendedProps?.eventId == "preview" ? "none" : "all"
              }}
            >
              {!eventInfo.event.extendedProps.block && (
                <Avatar
                  sx={{
                    width: 24,
                    height: 24,
                    mr: 1,
                    // backgroundColor: '#E9E8EA',

                    '&. MuiAvatar-root': {},
                  }}
                  alt='customer'
                  src={eventInfo.event.extendedProps.customerImage}
                />
              )}
            </Box>
          ) : (
            <Box
              sx={{
                display: 'flex',
                p: '2px',
                position: 'relative',
                overflow: 'hidden',
                pointerEvents: eventInfo?.event?.extendedProps?.eventId == "preview" ? "none" : "all"
              }}
            >
              {!eventInfo.event.extendedProps.block && (
                <Avatar
                  sx={{
                    width: 17,
                    height: 17,
                    mr: 1,
                  }}
                  alt='customer'
                  src={eventInfo.event.extendedProps.customerImage}
                />
              )}
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <Body2 sx={{ fontWeight: 400, fontSize: '11px' }}>
                  {eventInfo?.event?.extendedProps?.customer}
                </Body2>
                {duration >= 30 && (
                  <Body2 sx={{ fontWeight: 600, fontSize: '11px' }}>
                    {eventInfo?.event?.extendedProps?.service}
                  </Body2>
                )}
                {duration >= 45 && (
                  <Body2 sx={{ fontWeight: 400, fontSize: '8px' }}>
                    {startTime.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}{' '}
                    -{' '}
                    {endTime.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </Body2>
                )}
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  gap: '4px',
                  position: 'absolute',
                  bottom: 0,
                  right: '4px',
                }}
              >
                {eventInfo.event.extendedProps.isRepeat && (
                  <RepeateSvg
                    style={{
                      right: '4px',
                      width: '12px',
                      height: '12px',
                      color: '#5546A0',
                    }}
                  />
                )}
                {eventInfo.event.extendedProps.hasNote && (
                  <EditSvg
                    style={{
                      right: '4px',
                      width: '12px',
                      height: '12px',
                      color: '#5546A0',
                    }}
                  />
                )}
                {eventInfo.event.extendedProps.membership && (
                  <AwardSvg
                    style={{
                      right: '4px',
                      width: '12px',
                      height: '12px',
                      color: '#5546A0',
                    }}
                  />
                )}
              </Box>
            </Box>
          )}
        </>
      );
    } else if (eventInfo.event.extendedProps.block) {
      <Box
        sx={{
          display: 'flex',
          p: 3,
          overflow: 'hidden',
          pointerEvents: eventInfo?.event?.extendedProps?.eventId == "preview" ? "none" : "all"
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            pl: 2,
          }}
        >
          <Body2 sx={{ fontWeight: 600, fontSize: '11px' }}>
            {eventInfo?.event?.extendedProps?.service}
          </Body2>
          <Body2 sx={{ fontWeight: 400, fontSize: '8px' }}>
            {startTime.toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })}{' '}
            -{' '}
            {endTime.toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Body2>
        </Box>
      </Box>;
    }
    return (
      <Box
        sx={{
          display: 'flex',
          p: '2px',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {!eventInfo.event.extendedProps.block && (
          <Avatar
            sx={{
              width: 17,
              height: 17,
              mr: 1,
            }}
            alt='customer'
            src={eventInfo.event.extendedProps.customerImage}
          />
        )}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <Body2 sx={{ fontWeight: 400, fontSize: '11px' }}>
            {eventInfo?.event?.extendedProps?.customer}
          </Body2>
          {duration >= 30 && (
            <Body2 sx={{ fontWeight: 600, fontSize: '11px' }}>
              {eventInfo?.event?.extendedProps?.service}
            </Body2>
          )}
          {duration >= 45 && (
            <Body2 sx={{ fontWeight: 400, fontSize: '8px' }}>
              {startTime.toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })}{' '}
              -{' '}
              {endTime.toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Body2>
          )}
        </Box>
        <Box
          sx={{
            display: 'flex',
            gap: '4px',
            position: 'absolute',
            bottom: 0,
            right: '4px',
          }}
        >
          {eventInfo.event.extendedProps.isRepeat && (
            <RepeateSvg
              style={{
                right: '4px',
                width: '12px',
                height: '12px',
                color: '#5546A0',
              }}
            />
          )}
          {eventInfo.event.extendedProps.hasNote && (
            <EditSvg
              style={{
                right: '4px',
                width: '12px',
                height: '12px',
                color: '#5546A0',
              }}
            />
          )}
          {eventInfo.event.extendedProps.membership && (
            <AwardSvg
              style={{
                right: '4px',
                width: '12px',
                height: '12px',
                color: '#5546A0',
              }}
            />
          )}
        </Box>
      </Box>
    );
  }

  const handleEventReceive = async (info, employeeId) => {
    const { start, extendedProps } = info.event;

    setOpenMoveModal({
      open: true,
      appointmentId: extendedProps?.item,
      employeeId: employeeId,
      date: extendedProps?.date,
      startAt: get24HourTimeFromISOString(start),
    });
  };

  const handleEventDrop = (dropInfo) => {
    const { start, extendedProps } = dropInfo.event;
    setOpenMoveModal({
      open: true,
      appointmentId: extendedProps?.item,
      employeeId: extendedProps?.employeeId,
      date: extendedProps?.date,
      startAt: get24HourTimeFromISOString(start),
    });
  };

  const eventResizeHandler = (resizeInfo: EventResizeDoneArg) => {
    const { startStr, endStr, extendedProps } = resizeInfo.event;
    const difference = DateTime.fromISO(endStr)?.diff(DateTime.fromISO(startStr), ['minutes'])?.toObject()?.minutes ?? 0;
    if (difference) {
      updateAppointmentDuration.mutate({
        appointmentId: extendedProps?.eventId,
        itemId: extendedProps?.item,
        duration: difference
      });
    }

  };

  const getWorkingHoursForDay = (dayOfWeek, workingHours) => {
    const adjustedDayOfWeek = (dayOfWeek + 6) % 7;
    const dayHours = workingHours?.find(
      (hours) => hours.weekDay === adjustedDayOfWeek
    );
    if (dayHours && dayHours.isOpen) {
      return {
        slotMinTime: dayHours.startAt,
        slotMaxTime: dayHours.endAt,
      };
    }
    return {
      slotMinTime: '08:00:00',
      slotMaxTime: '23:00:00',
    };
  };
  const eventDidMount = (info) => {
    if (
      info.view.type === 'timeGridWeek' &&
      info.event.display === 'inverse-background'
    ) {
      info.el.classList.add('working-hours');
    }
  };
  const createBusinessHoursEvents = (employee) => {
    return (employee?.workingHours || []).flatMap((wh) => {
      const workingDate = new Date(wh.date).toISOString()?.split('T')[0]; // YYYY-MM-DD

      // If isNotWorking is true or times is empty, return a full-day non-working event
      if (wh.isNotWorking || wh.times?.length === 0) {

        return [{
          groupId: 'businessHours',
          start: `${workingDate}T00:00:00`,
          end: `${workingDate}T23:59:59`,
          display: 'background',
          color: '#B0B0B0',
          extendedProps: {
            workingHour: false,
          },
        }];
      }

      // For working days, create events for non-working hours
      const workingHourEvents = [];
      let currentTime = '00:00:00';

      wh.times.forEach((time) => {
        // Add non-working hour before the shift starts
        if (currentTime !== time.startAt) {
          workingHourEvents.push({
            groupId: 'businessHours',
            start: `${workingDate}T${currentTime}`,
            end: `${workingDate}T${time.startAt}`,
            display: 'background',
            color: '#B0B0B0',
            extendedProps: {
              workingHour: false,
            },
          });
        }
        currentTime = time.endAt;
      });

      // Add non-working hour after the last shift ends
      if (currentTime !== '23:59:59') {
        workingHourEvents.push({
          groupId: 'businessHours',
          start: `${workingDate}T${currentTime}`,
          end: `${workingDate}T23:59:59`,
          display: 'background',
          color: '#B0B0B0',
          extendedProps: {
            workingHour: false,
          },
        });
      }

      return workingHourEvents;
    });
  };
  const createEvents = (item) => {
    if (!item) return [];
    const services = item.services || [];
    const timeBlocks = item.timeBlocks || [];
    return [
      ...services?.map((service) => ({
        id: service.id + service.service + service.startAt,
        start: service.date + 'T' + service.startAt,
        end: service.date + 'T' + service.endAt,
        backgroundColor: service.isOnline
          ? '#D4EEF9'
          : service.status === 'confirmed'
            ? '#E0DDEE'
            : service.status === 'inService'
              ? '#FCE1EB'
              : service.status === 'completed'
                ? '#D0E3DE'
                : '#E9E8EA',
        borderColor: service.isOnline
          ? '#29ABE2'
          : service.status === 'confirmed'
            ? '#5546A0'
            : service.status === 'inService'
              ? '#EB5F8C'
              : service.status === 'completed'
                ? '#00674B'
                : '#494454',
        extendedProps: {
          customer: service.customer.name,
          customerImage: service.customer.image,
          employeeId: item?.employee?.id,
          workingHours: item?.employee?.workingHours,
          service: service.service,
          eventId: service.id,
          date: service?.date,
          item: service?.item,
          block: false,
          status: service?.status,
          isRepeat: service?.hasRepeating,
          hasNote: service?.hasNote,
          isOnline: service?.isOnline,
          membership: service?.membership,
        },
      })),
      ...timeBlocks?.map((block) => ({
        id: block.id,
        start: block.date + 'T' + block.startAt,
        end: block.date + 'T' + block.endAt,
        className: 'blocked-time',
        extendedProps: {
          eventId: block.id,
          service: block.reason,
          reason: block.reason,
          isRepeat: block.isRepeat,
          block: true,
          borderColor: '#494454',
        },
      })),
    ];
  };

  useEffect(() => {
    if (!selectedDate) {
      return;
    }
    let startDate: string | null = null;
    let endDate: string | null = null;
    if (currentView == "timeGridDay") {
      const date = DateTime.fromISO(selectedDate?.toISOString()).toLocal().toISODate()!;
      if (appointmentFilter.startDate <= date && appointmentFilter.endDate >= date) {
        startDate = appointmentFilter.startDate;
        endDate = appointmentFilter.endDate;
      } else {
        startDate = DateTime.fromISO(selectedDate?.toISOString()).toLocal().minus({ days: 7 }).toISODate();
        endDate = DateTime.fromISO(selectedDate?.toISOString()).toLocal().plus({ days: 7 }).toISODate();
      }
    }

    if (currentView == "timeGridWeek") {
      startDate = DateTime.fromISO(selectedDate?.toISOString()).toLocal().startOf('week').minus({ weeks: 2 }).toISODate()!;
      endDate = DateTime.fromISO(selectedDate?.toISOString()).toLocal().endOf('week').plus({ weeks: 2 }).toISODate()!;
      if (appointmentFilter.startDate <= startDate && appointmentFilter.endDate >= endDate) {
        startDate = appointmentFilter.startDate;
        endDate = appointmentFilter.endDate;
      }
    }

    if (currentView == "dayGridMonth") {
      startDate = DateTime.fromISO(selectedDate?.toISOString()).toLocal().startOf('month').minus({ months: 1 }).toISODate()!;
      endDate = DateTime.fromISO(selectedDate?.toISOString()).toLocal().endOf('month').plus({ months: 1 }).toISODate()!;
      if (appointmentFilter.startDate <= startDate && appointmentFilter.endDate >= endDate) {
        startDate = appointmentFilter.startDate;
        endDate = appointmentFilter.endDate;
      }
    }

    if (startDate && endDate) {
      setAppointmentFilter((prevFilter) => ({
        ...prevFilter,
        startDate,
        endDate,
      }));
    }
  }, [selectedDate, currentView]);


  if (isLoading) {
    return (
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
          height: '100%',
        }}
      >
        <HeaderAppointment
          handleViewChange={handleViewChange}
          handleTodayClick={handleTodayClick}
          handlePrevClick={handlePrevClick}
          handleNextClick={handleNextClick}
          onWaitListClick={() => setWaitListModal(true)}
          onFilterClick={() => setFilterModal(true)}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
        />
        <Loading />
      </Box>
    );
  }

  type WorkingHoursType = {
    times: Array<any>;
    isNotWorking: boolean;
    date: string; // ISO date string
    reason: string | null;
  };
  const getTodayWorkingHours = (list?: any): WorkingHoursType | undefined => {
    const today = new Date().toISOString().split('T')[0]; // Get today's date in YYYY-MM-DD format
    return list?.find(item => item.date === today);
  };

  return (
    <>
      <Box
        sx={{
          ml: 5,
          mr: 3,
          height: "100%",
          boxShadow: (theme) => theme.shadows[9],
          backgroundColor: (theme) => theme.palette.grey[100],
          borderRadius: (theme) => theme.spacing(3.5),
          border: (theme) => `1px solid ${theme.palette.grey[300]}`,
          position: 'relative',
          overflow: 'auto',
          display: "flex",
          flexDirection: "column"
        }}
      >
        <HeaderAppointment
          handleViewChange={handleViewChange}
          handleTodayClick={handleTodayClick}
          handlePrevClick={handlePrevClick}
          handleNextClick={handleNextClick}
          onWaitListClick={() => setWaitListModal(true)}
          onFilterClick={() => setFilterModal(true)}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
        />
        <Box
          sx={{
            display: 'flex',
            width: '100%',
            justifyContent: 'space-around',
            pt: 1,
            position: 'sticky',
            top: 117,
            zIndex: 100,
            backgroundColor: '#f7f7f9',
            paddingLeft: currentView == "dayGridMonth" ? 0 : '50px',
            paddingRight: currentView == "dayGridMonth" ? 0 : '12px',
          }}
        >
          {(currentView == 'timeGridDay' ? employees : employees?.slice(0))?.map((item) => (
            <AvatarsWrapper
              key={item?.id}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                mb: 1,
                width: '100%'
              }}
              id='sticky-avatar'
              employeeIdsLength={employees?.length}
            >
              <CustomerAvatar
                name={item?.name}
                imageSrc={item?.image}
                size={36}
              />
              <Body2 sx={{ fontSize: '16px', fontWeight: 500, width: '100%', overflow: 'hidden', textWrap: 'nowrap', textAlign: 'center' }}>
                {item?.name}
              </Body2>
              {getTodayWorkingHours(item?.workingHours)?.isNotWorking &&
                <Body2
                  sx={{
                    fontSize: '14px',
                    fontWeight: 500,
                    width: '100%',
                    overflow: 'hidden',
                    textWrap: 'wrap',
                    textAlign: 'center',
                    position: 'absolute',
                    top: '140%',
                    color: '#e34545',
                    textTransform: 'capitalize'
                  }}>
                  {getTodayWorkingHours(item?.workingHours)?.reason || "other"}
                </Body2>}
            </AvatarsWrapper>
          ))}
        </Box>
        <StyleWrapper
          employeeIdsLength={(currentView == 'timeGridDay' ? employees : employees?.slice(0))?.length ?? 0}
          style={{
            display: 'flex',
          }}
        >
          {appointments?.results?.length === 0 ? (
            <div style={{ width: '100vw' }}>
              <FullCalendar
                locale={lang === 'ar' ? 'ar' : 'en'}
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                editable={true}
                droppable={true}
                selectable={true}
                selectMirror={true}
                dayMaxEvents={true}
                headerToolbar={false}
                height='100%'
                slotDuration={`00:${(schedulingOptions?.calendarTimeSize || 20) < 10 ? '0' : ''}${schedulingOptions?.calendarTimeSize || 20}:00`}
                slotLabelInterval='01:00:00'
                allDaySlot={false}
                initialView={'timeGridDay'}
                nowIndicator={true}
                slotMinTime='08:00:00' // Calendar starts at 8 AM
                slotMaxTime='23:00:00' // Calendar ends at 11 PM
              />
            </div>
          ) : (
            (currentView == 'timeGridDay' ? appointments?.results : appointments?.results?.slice(0))?.map((item, index) => {
              const events = createEvents(item);
              const businessHoursEvents = createBusinessHoursEvents(
                item.employee
              );

              const preview = appointmentPreview.filter(preview => item.employee?.id == preview.employeeId).map(preview => {
                return ({
                  id: "preview" + preview.startAt,
                  start: preview.startAt,
                  end: preview.endAt,
                  backgroundColor: (preview.isBlock) ? "#d1d1d1" : '#cef5d8',
                  borderColor: (preview.isBlock) ? "#b3b3b3" : '#badec4',
                  className: (preview.isBlock) ? 'blocked-time' : undefined,
                  editable: false,
                  extendedProps: {
                    customer: preview.customerName ?? '',
                    customerImage: preview.customerImage ?? '',
                    employeeId: preview.employeeId,
                    service: preview.serviceName ?? '',
                    eventId: "preview",
                    block: preview.isBlock
                  },
                });
              });

              return (
                <StyledBox
                  className={
                    lang === 'ar'
                      ? index === (appointments?.results?.length ?? 0) - 1
                        ? ''
                        : 'hide-axis'
                      : index !== 0
                        ? 'hide-axis'
                        : ''
                  }
                  // index={index}
                  employeeIdsLength={(currentView == 'timeGridDay' ? employees : employees?.slice(0))?.length}
                  key={item?.employee?.id}
                  data-employee-id={item?.employee?.id}
                >
                  <FullCalendar
                    locale={lang === 'ar' ? 'ar' : 'en'}
                    data-employee-id={item?.employee?.id}
                    key={currentView}
                    ref={calendarRefs[index]}
                    plugins={[
                      dayGridPlugin,
                      timeGridPlugin,
                      interactionPlugin,
                      listPlugin,
                    ]}
                    editable={true}
                    droppable={true}
                    selectable={true}
                    // selectMirror={true}
                    eventDrop={handleEventDrop}
                    eventReceive={(info) =>
                      handleEventReceive(info, item?.employee?.id)
                    }
                    eventDidMount={eventDidMount}
                    eventResize={eventResizeHandler}
                    dayMaxEvents={true}
                    headerToolbar={false}
                    height='100%'
                    select={(selectInfo) => {
                      handleDateSelect(selectInfo, item?.employee?.id)
                    }
                    }
                    eventContent={renderEventContent}
                    eventClick={handleEventClick}
                    slotDuration={`00:${(schedulingOptions?.calendarTimeSize || 20) < 10 ? '0' : ''}${schedulingOptions?.calendarTimeSize || 20}:00`}
                    slotLabelInterval='01:00:00'
                    allDaySlot={false}
                    events={[...events, ...businessHoursEvents, ...preview]}
                    initialView={currentView}
                    initialDate={selectedDate.format("YYYY-MM-DD")}
                    datesSet={(dateInfo) => {
                      const viewDate = new Date(dateInfo.start);
                      const viewDayOfWeek = viewDate.getDay();
                      const { slotMinTime, slotMaxTime } =
                        getWorkingHoursForDay(
                          viewDayOfWeek,
                          appointments?.businessWorkingHours?.workingHours
                        );
                      dateInfo.view.calendar.setOption(
                        'slotMinTime',
                        slotMinTime
                      );

                      dateInfo.view.calendar.setOption(
                        'slotMaxTime',
                        slotMaxTime
                      );
                      let diffHoursHeight;
                      if (dateInfo.view.type === 'timeGridWeek') {
                        diffHoursHeight =
                          calcDifferentHoursHeight(slotMinTime, slotMaxTime) +
                          14;
                      } else {
                        diffHoursHeight = calcDifferentHoursHeight(
                          slotMinTime,
                          slotMaxTime
                        );
                      }
                      dateInfo.view.calendar.setOption(
                        'height',
                        diffHoursHeight
                      );
                    }}
                    nowIndicator={true}
                    dayHeaderContent={(args) => {
                      const view = args.view.type;
                      if (view === 'timeGridWeek') {
                        const date = args.date;
                        const options: Intl.DateTimeFormatOptions = { weekday: 'short', day: 'numeric' };
                        const dateString = new Intl.DateTimeFormat(
                          lang,
                          options
                        ).format(date);
                        const [weekday, day] = dateString?.split(' ');
                        return (
                          <div>
                            <div
                              style={{ fontSize: '14px', fontWeight: '500' }}
                            >
                              {day}
                            </div>
                            <div
                              style={{ fontSize: '14px', fontWeight: '500' }}
                            >
                              {weekday}
                            </div>

                          </div>
                        );
                      } else if (view === 'timeGridDay') {
                        const date = args.date;
                        const options: Intl.DateTimeFormatOptions = { weekday: 'long' };
                        const dateString = new Intl.DateTimeFormat(
                          lang,
                          options
                        ).format(date);
                        return <div style={{ fontSize: '14px', fontWeight: '500' }}>
                          {dateString}
                        </div>;
                      } else {
                        return args.text;
                      }

                    }}
                  />
                </StyledBox>
              );
            })
          )}
        </StyleWrapper>
      </Box>

      {(appointmentModal && appointmentPreview.length) && (
        <NewAppointmentDrawer
          onClose={() => setAppointmentModal(false)}
          appointments={appointments}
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
      {checkoutReopenDrawer && <CheckoutDrawerReopen />}

      {singleCheckoutDrawer && <SingleCheckoutDrawer />}
      {finalCheckout && <FinalCheckoutDrawer />}
      {(timeBlockDrawer && appointmentPreview?.[0]?.isBlock) && <TimeBlockDrawer />}
      {timeBlockInfoDrawer && <TimeBlockInfoDrawer />}

      {paymentDrawer && <PaymentDrawer />}
      {customerDetailDrawer && <CustomerDetailDrawer />}
      {appointmentInfoDrawer && <AppointmentInfoDrawer />}
      {appointmentEditDrawer && <AppointmentEditDrawer />}
      <NotifyMoveCustomerModal
        openMoveModal={openMoveModal}
        onClose={() => setOpenMoveModal({ ...openMoveModal, open: false })}
      />
      <WorkingHourNotifyModal
        open={openWorkingHourModal}
        onClose={(remove: boolean) => {
          setOpenWorkingHourModal(false);
          if (remove) {
            setAppointmentPreview([]);
          }
        }}
        onConfirm={() => {
          handleSelectAppointment();
        }}
      />
      <SetTimeWarningServiceModal
        open={conflictTimeModal}
        onClose={() => {
          setConflictTimeModal(false);
        }}
        onConfirm={() => {
          setConflictTimeModal(false);
        }}
      />
    </>
  );
};

export default MainAppointmentScreen;

const AvatarsWrapper = styled(Box) <{ employeeIdsLength: number }>`
  p {
    font-size: ${(props) => (props.employeeIdsLength > 10 ? '14px' : '16px')};
    font-weight: 500;
  }
`;

const StyledBox = styled(Box) <{ employeeIdsLength: number }>`
  width: ${(props) => `calc((100vw - 50px) / ${props.employeeIdsLength})`};

  &:first-child {
    width: ${(props) =>
    `calc(((100vw - 50px) / ${props.employeeIdsLength}) + 60px)`};
  }
`;

const StyleWrapper = styled(Box) <{ employeeIdsLength: number }>`
  height: 100%;
  overflow: auto;
  .fc-media-screen {
    height: 100% !important
  }
  .fc-timeGridWeek-view .fc-event {
    ${(props) =>
    props.employeeIdsLength !== 1 &&
    `
      width: 36px !important;
      border-radius: 50px;
    `}
  }
  .fc-timeGridWeek .fc-day {
    border-right: 1px solid #e0e0e0;
  }
  .fc .fc-timegrid-slot-label {
    width: 50px;
  }

  .hide-axis .fc-timegrid-slot-label {
    display: none;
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
  }
  .fc-list-event {
    height: unset;
  }
  .fc .fc-today {
    background-color: white !important;
  }
  .fc-view {
    background-color: white !important;
  }
  .fc-timegrid-slot-label {
    border: 0;
  }
  .fc-scrollgrid-shrink {
    border-top: 1px solid #aeaeae;
  }
  .fc-scroller{
    height: 100% !important;
    overflow: hidden !important;
    position: relative
  }
  .fc-day-today {
    background-color: white !important;
  }
  .fc-timeGridWeek-view .working-hours {
    border-radius: 0 !important;
    width: unset !important;
  }
  .fc-col-header-cell-cushion,
  .fc-timegrid-slot-label-cushion {
    font-family: 'Inter', 'Quicksand';
    font-weight: 500;
  }
`;
