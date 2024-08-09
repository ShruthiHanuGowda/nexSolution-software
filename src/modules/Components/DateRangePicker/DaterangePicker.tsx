
import { ArrowLeft, ArrowRight } from '@flyksoft/icons/svg/common copy';
import './dateRangePicker.css';
import { useEffect, useState } from 'react';

function formatDate(dateString: string) {
    let [year, month, day] = dateString.split('-');


    month = month.padStart(2, '0');
    day = day.padStart(2, '0');

    return `${year}-${month}-${day}`;
}

function daysInMonth(month, year) {
    return new Date(parseInt(year), parseInt(month) + 1, 0).getDate();
}

function getDatesBetween(startDate, endDate) {
    const dates: string[] = [];
    let currentDate = new Date(startDate);

    while (currentDate <= new Date(endDate)) {

        const formattedDate = currentDate.toISOString().split('T')[0];
        dates.push(formattedDate);


        currentDate.setDate(currentDate.getDate() + 1);
    }

    return dates;
}

export const DateRangePicker = () => {

    const [date, setDate] = useState<Date>(new Date());
    const [headerDate, setHeaderDate] = useState<string | null>();
    const [dayOfMonths, setDayOfMonth] = useState<{ day: number, month: number, year: number }[]>([]);
    const [startDate, setStartDate] = useState<string | null>(null);
    const [endDate, setEndDate] = useState<string | null>(null);
    const [betweenDates, setBetweenDates] = useState<string[]>([]);

    const handleUpdateMonth = (count: number) => {

        const newDate = new Date(date.setMonth(date.getMonth() + count));


        setDate(newDate);
    }


    const handleSelectedDate = (e) => {

        if (!startDate) {
            setBetweenDates([]);
            return setStartDate(formatDate(e.target.value));
        } else if (startDate == formatDate(e.target.value)) {
            setBetweenDates([]);
            setEndDate(null);
            return setStartDate(formatDate(e.target.value));

        } else if (formatDate(e.target.value) < startDate) {
            setEndDate(startDate);
            setStartDate(formatDate(e.target.value));
          
            return  setBetweenDates(getDatesBetween(formatDate(e.target.value), startDate));
        } else if (!endDate) {
            setBetweenDates(getDatesBetween(startDate, formatDate(e.target.value)));
            return setEndDate(formatDate(e.target.value));
        } else if (startDate && endDate) {
            setStartDate(formatDate(e.target.value));
            setBetweenDates([]);
            return setEndDate(null);
        }

    }

    useEffect(() => {

        const month = ["January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"][date.getMonth()];
        setHeaderDate(month + ' ' + date.getFullYear());

        const days = daysInMonth(date.getMonth(), date.getFullYear());
        let newDays: { day: number, month: number, year: number }[] = [];
        for (let i = 1; i <= days; i++) {
            newDays.push({ day: i, month: date.getMonth(), year: date.getFullYear() });

        }

        setDayOfMonth(newDays);
    }, [date]);

    return (
        <>
            <div className="datePicker">
                <div className="datePickerHeader">
                    <button className="arrow" onClick={() => handleUpdateMonth(-1)}>
                        <ArrowLeft />
                    </button>
                    <h2 className="month">{headerDate}</h2>
                    <button className="arrow" onClick={() => handleUpdateMonth(1)}>
                        <ArrowRight />
                    </button>
                </div>
                <div className="datePickerBody">
                    {dayOfMonths.map(date => (
                        <div className={betweenDates.includes(formatDate(`${date.year}-${date.month}-${date.day}`)) ?
                            "selectedDate"
                            : "notSelectedDate"
                        }>
                            <button key={date.day} value={`${date.year}-${date.month}-${date.day}`} onClick={(e) => handleSelectedDate(e)} className={
                                ((startDate == formatDate(`${date.year}-${date.month}-${date.day}`)
                                    ||
                                    (endDate == formatDate(`${date.year}-${date.month}-${date.day}`)
                                    )))
                                    ? 'selectedNumberOfDay'
                                    : betweenDates.includes(formatDate(`${date.year}-${date.month}-${date.day}`)) ?
                                    "betweenNumberOfDay"
                                    :'numberOfDay'
                            }>
                                {date.day}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}