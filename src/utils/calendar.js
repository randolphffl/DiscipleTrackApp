import { format } from 'date-fns';

// Generate Google Calendar URL
export const generateGoogleCalendarUrl = (title, description, startDate, duration = 60) => {
  const start = new Date(startDate);
  const end = new Date(start.getTime() + duration * 60000);
  
  const formatGoogleDate = (date) => {
    return format(date, "yyyyMMdd'T'HHmmss");
  };
  
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    details: description,
    dates: `${formatGoogleDate(start)}/${formatGoogleDate(end)}`,
  });
  
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
};

// Generate .ics file content
export const generateIcsFile = (title, description, startDate, duration = 60) => {
  const start = new Date(startDate);
  const end = new Date(start.getTime() + duration * 60000);
  
  const formatIcsDate = (date) => {
    return format(date, "yyyyMMdd'T'HHmmss");
  };
  
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//DiscipleTrack//Campus Ministry//EN',
    'BEGIN:VEVENT',
    `DTSTART:${formatIcsDate(start)}`,
    `DTEND:${formatIcsDate(end)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description.replace(/\n/g, '\\n')}`,
    'STATUS:CONFIRMED',
    'SEQUENCE:0',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  
  return icsContent;
};

// Download .ics file
export const downloadIcsFile = (title, description, startDate, duration = 60) => {
  const icsContent = generateIcsFile(title, description, startDate, duration);
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${title.replace(/\s+/g, '_')}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
};
