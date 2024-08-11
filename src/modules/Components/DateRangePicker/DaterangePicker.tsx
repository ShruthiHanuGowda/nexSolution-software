
import { ArrowLeft, ArrowRight, CloseSvg } from '@flyksoft/icons/svg/common copy';
import './dateRangePicker.css';
import { useEffect, useRef, useState } from 'react';
import { CalendarIcon } from '@mui/x-date-pickers';

function formatNumberDate(dateString: string) {
    let [year, month, day] = dateString.split('-');


    month = month.padStart(2, '0');
    day = day.padStart(2, '0');

    return `${year}-${month}-${day}`;
}

function daysInMonth(month: string, year: string) {
    return new Date(parseInt(year), parseInt(month) + 1, 0).getDate();
}

function getDatesBetween(startDate: string, endDate: string) {
    const dates: string[] = [];
    let currentDate = startDate;

    while (currentDate <= endDate) {

        const formattedDate = currentDate;
        const getCountOFMonth = daysInMonth(currentDate.split('-')[1], currentDate.split('-')[0]);

        dates.push(formattedDate);

        let day = Number(currentDate.split('-')[2]);
        if (getCountOFMonth > Number(currentDate.split('-')[2])) {
            day = Number(currentDate.split('-')[2]) + 1;
        } else if (getCountOFMonth == Number(currentDate.split('-')[2])) {
            day = 1
        }

        let month = Number(currentDate.split('-')[1]);
        if ((getCountOFMonth == Number(currentDate.split('-')[2])) && (12 > Number(currentDate.split('-')[1]))) {
            month = Number(currentDate.split('-')[1]) + 1;
        } else if ((getCountOFMonth == Number(currentDate.split('-')[2])) && (12 == Number(currentDate.split('-')[1]))) {
            month = 1;
        }

        let year = Number(currentDate.split('-')[0]);
        if ((12 == Number(currentDate.split('-')[1]))) {
            year = Number(currentDate.split('-')[0]) + 1
        }

        const fixFormat = formatNumberDate(`${year}-${month}-${day}`);

        currentDate = fixFormat;
    }

    return dates;
}

function formatDate(dateString: string, format: string) {
    console.log(dateString);
    
    const day = dateString.split('-')[2].padStart(2, '0');
    const month = dateString.split('-')[1].padStart(2, '0');
    const year = dateString.split('-')[0]


    return format
        .replace('dd', day)
        .replace('mm', month)
        .replace('yyyy', String(year));
}

export const DateRangePicker = () => {
    const boxRef = useRef<any>(null);
    const [date, setDate] = useState<Date>(new Date());
    const [headerDate, setHeaderDate] = useState<string | null>();
    const [dayOfMonths, setDayOfMonth] = useState<{ day: number, month: number, year: number }[]>([]);
    const [startDate, setStartDate] = useState<string | null>(null);
    const [endDate, setEndDate] = useState<string | null>(null);
    const [betweenDates, setBetweenDates] = useState<string[]>([]);
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [enableYearAndMonth, setEnableYearAndMonth] = useState<boolean>(false);
    const listOfMonth = [
        {
            number: 1,
            name: "January"
        },
        {
            number: 2,
            name: "February"
        },
        {
            number: 3,
            name: "March"
        },
        {
            number: 4,
            name: "April"
        },
        {
            number: 5,
            name: "May"
        },
        {
            number: 6,
            name: "June"
        },
        {
            number: 7,
            name: "July"
        },
        {
            number: 8,
            name: "August"
        },
        {
            number: 9,
            name: "September"
        },
        {
            number: 10,
            name: "October"
        },
        {
            number: 11,
            name: "November"
        },
        {
            number: 12,
            name: "December"
        },

    ];

    const handleUpdateMonth = (count: number) => {

        const newDate = new Date(date.setMonth(date.getMonth() + count));

        setDate(newDate);
    }

    const handleSelectedMonth = (count: number) => {

        const newDate = new Date(date.setMonth(count));

        setDate(newDate);
        setEnableYearAndMonth(false);
    }

    const handleUpdateYear = (count: number) => {

        const newDate = new Date(date.setFullYear(date.getFullYear() + count));
        setDate(newDate);
    }


    const handleSelectedDate = (e) => {
      
        
        if (!startDate) {
            setBetweenDates([]);
            return setStartDate(formatNumberDate(e.target.value));
        } else if (startDate && endDate) {
            setStartDate(formatNumberDate(e.target.value));
            setBetweenDates([]);
            return setEndDate(null);
        } else if (formatNumberDate(e.target.value) < startDate) {
            setEndDate(startDate);
            setStartDate(formatNumberDate(e.target.value));
            setBetweenDates(getDatesBetween(formatNumberDate(e.target.value), startDate));
            return setIsOpen(false);
        } else if (!endDate) {
            setBetweenDates(getDatesBetween(startDate, formatNumberDate(e.target.value)));
            setEndDate(formatNumberDate(e.target.value));

            return setIsOpen(false);
        }

    }

    const handleDoubleClick = (e) => {

        if (startDate == formatNumberDate(e.target.value)) {
            setBetweenDates([]);
            setEndDate(null);
            setStartDate(formatNumberDate(e.target.value));

            return setIsOpen(false);
        }

    }

    const handleRemoveDates = () => {
        setStartDate(null);
        setEndDate(null);
        setBetweenDates([]);
    }

    const handleClickOutside = (event: any) => {
        if (boxRef.current && !boxRef.current.contains(event.target)) {
            setIsOpen(false);
        }
    };

    useEffect(() => {

        const month = [
            '',
            "January",
            "February",
            "March",
            "April",
            "May",
            "June",
            "July",
            "August",
            "September",
            "October",
            "November",
            "December"
        ][(date.getMonth() == 0) ? 12 : date.getMonth()];
       
        
        setHeaderDate(month + ' ' + date.getFullYear());

        const days = daysInMonth(String(date.getMonth()), String(date.getFullYear()));
        let newDays: { day: number, month: number, year: number }[] = [];
        for (let i = 1; i <= days; i++) {
            newDays.push({ day: i, month: (date.getMonth() == 0) ? 12 : date.getMonth(), year: date.getFullYear() });

        }

        setDayOfMonth(newDays);
    }, [date]);

    useEffect(() => {
        document.addEventListener('click', handleClickOutside, true);
        return () => {
            document.removeEventListener('click', handleClickOutside, true);
        };
    }, []);

    return (
        <>
            <div className="allParts">
                <div className='dateInputBox'>
                    <input type="text" className='dateRangeInput' onClick={() => setIsOpen(true)} name="dateRange" value={(startDate) ? `${formatDate(startDate, 'dd-mm-yyyy')} ${endDate ? 'to' : ''} ${(endDate) ? formatDate(endDate, 'dd-mm-yyyy') : ''}` : 'Select Date Range'} readOnly />
                    {startDate ? <CloseSvg className='calendarSvg' onClick={handleRemoveDates} /> : <CalendarIcon className='calendarSvg' />}
                </div>
                {!enableYearAndMonth ?
                    (<div className="datePicker" style={{ display: isOpen ? 'flex' : 'none' }} ref={boxRef}>
                        <div className="datePickerHeader">
                            <button className="arrow" onClick={() => handleUpdateMonth(-1)}>
                                <ArrowLeft />
                            </button>
                            <h2 className="month" onClick={() => setEnableYearAndMonth(true)}>{headerDate}</h2>
                            <button className="arrow" onClick={() => handleUpdateMonth(1)}>
                                <ArrowRight />
                            </button>
                        </div>
                        <div className="datePickerBody" >
                            {dayOfMonths.map(date => (
                                <div className={betweenDates.includes(formatNumberDate(`${date.year}-${date.month}-${date.day}`)) ?
                                    "selectedDate"
                                    : "notSelectedDate"
                                }>
                                    <button
                                        key={date.day}
                                        value={`${date.year}-${date.month}-${date.day}`}
                                        onClick={(e) => handleSelectedDate(e)}
                                        onDoubleClick={(e) => handleDoubleClick(e)}
                                        className={
                                            ((startDate == formatNumberDate(`${date.year}-${date.month}-${date.day}`)
                                                ||
                                                (endDate == formatNumberDate(`${date.year}-${date.month}-${date.day}`)
                                                )))
                                                ? 'selectedNumberOfDay'
                                                : betweenDates.includes(formatNumberDate(`${date.year}-${date.month}-${date.day}`)) ?
                                                    "betweenNumberOfDay"
                                                    : 'numberOfDay'
                                        }>
                                        {date.day}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>)
                    :

                    (<div className="datePicker" style={{ display: isOpen ? 'flex' : 'none' }} ref={boxRef}>
                        <div className="datePickerHeader">
                            <button className="arrow" onClick={() => handleUpdateYear(-1)}>
                                <ArrowLeft />
                            </button>
                            <h2 className="year" >{new Date(headerDate!).getFullYear()}</h2>
                            <button className="arrow" onClick={() => handleUpdateYear(1)}>
                                <ArrowRight />
                            </button>
                        </div>
                        <div className="datePickerBody">
                            {listOfMonth.map(month => (
                                <div className={"notSelectedDate"}>
                                    <button
                                        key={month.number}
                                        value={month.number}
                                        onClick={(e: any) => handleSelectedMonth(Number(e.target.value))}
                                        className='monthButton'
                                    >
                                        {month.name}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>)
                }
            </div>
        </>
    );
}