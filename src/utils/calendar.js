/**
 * Generates RFC 5545 (.ics) calendar downloads for individual events
 * or the complete multi-day wedding schedule.
 */

function toIcsUtc(isoString) {
  const d = new Date(isoString);
  const pad = (n) => String(n).padStart(2, '0');
  return (
    d.getUTCFullYear() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    'T' +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    pad(d.getUTCSeconds()) +
    'Z'
  );
}

function escapeIcsText(str = '') {
  return String(str)
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

function buildVEvent(event) {
  const stamp = toIcsUtc(new Date().toISOString());
  return [
    'BEGIN:VEVENT',
    `UID:${event.id}-aarav-kiara-2027@wedding.local`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${toIcsUtc(event.startIso)}`,
    `DTEND:${toIcsUtc(event.endIso)}`,
    `SUMMARY:${escapeIcsText(`Aarav & Kiara — ${event.name}`)}`,
    `LOCATION:${escapeIcsText(event.venue)}`,
    `DESCRIPTION:${escapeIcsText(`${event.description} Dress Code: ${event.dressCode}`)}`,
    'END:VEVENT',
  ].join('\r\n');
}

function triggerIcsDownload(filename, content) {
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadEventIcs(event) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Aarav & Kiara Wedding//Jaipur 2027//EN',
    'CALSCALE:GREGORIAN',
    buildVEvent(event),
    'END:VCALENDAR',
  ].join('\r\n');

  triggerIcsDownload(`aarav-kiara-${event.id}.ics`, ics);
}

export function downloadAllEventsIcs(events) {
  const vevents = events.map(buildVEvent).join('\r\n');
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Aarav & Kiara Wedding//Jaipur 2027//EN',
    'CALSCALE:GREGORIAN',
    vevents,
    'END:VCALENDAR',
  ].join('\r\n');

  triggerIcsDownload('aarav-kiara-jaipur-wedding-2027.ics', ics);
}
