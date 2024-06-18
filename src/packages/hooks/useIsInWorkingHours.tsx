import { useEffect, useState } from 'react';

export const useEmployeeWorkingHoursSelection = (
  date,
  time,
  appointments,
  employeeId
) => {
  const [isInWorkingHours, setIsInWorkingHours] = useState(null);

  useEffect(() => {
    if (date && time && appointments && employeeId) {
      const dateTimeStr = `${date}T${time}:00.000Z`;
      // Find the employee's working hours
      const employee = appointments.results.find(
        (item) => item.employee.id === employeeId
      );
      const workingHours = employee?.employee?.workingHours || [];

      // Check if the selected time falls within the working hours
      const selectedTime = new Date(dateTimeStr);
      let isInWorkingHours = false;

      for (const wh of workingHours) {
        const workingDate = wh.date;

        if (workingDate === date) {
          for (const time of wh.times) {
            const workingStart = new Date(
              `${workingDate}T${time.startAt}.000Z`
            );
            const workingEnd = new Date(`${workingDate}T${time.endAt}.000Z`);

            if (selectedTime >= workingStart && selectedTime <= workingEnd) {
              isInWorkingHours = true;
              break;
            }
          }
        }
        if (isInWorkingHours) {
          break;
        }
      }

      setIsInWorkingHours(isInWorkingHours);
    }
  }, [date, time, appointments, employeeId]);

  return isInWorkingHours;
};
