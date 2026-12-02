export const EVENT_DETAILS = {
  title: "Engagement Ceremony — Dr. Malavika & Dr. Vishnu",
  description:
    "Together with their families, Dr. Malavika & Dr. Vishnu invite you to celebrate their engagement. Auspicious Muhurtam: 9:40 AM – 10:35 AM IST, followed by traditional engagement lunch.",
  location: "CSM Hall, Le Méridien Kochi, Maradu, Ernakulam, Kerala",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Le+Meridien+Kochi+Maradu+Ernakulam",
  // Jan 27, 2027 09:40 AM IST (UTC+05:30) = 04:10:00Z
  startUtc: "20270127T041000Z",
  // Jan 27, 2027 12:30 PM IST (UTC+05:30) = 07:00:00Z
  endUtc: "20270127T070000Z",
  targetIsoIst: "2027-01-27T09:40:00+05:30",
} as const;

export function buildGoogleCalendarUrl(): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: EVENT_DETAILS.title,
    dates: `${EVENT_DETAILS.startUtc}/${EVENT_DETAILS.endUtc}`,
    details: EVENT_DETAILS.description,
    location: EVENT_DETAILS.location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildIcsContent(): string {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Dr. Malavika & Dr. Vishnu//Engagement Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:malavika-vishnu-engagement-20270127@maluwedding.local",
    `DTSTAMP:20261203T000000Z`,
    `DTSTART:${EVENT_DETAILS.startUtc}`,
    `DTEND:${EVENT_DETAILS.endUtc}`,
    `SUMMARY:${EVENT_DETAILS.title}`,
    `DESCRIPTION:${EVENT_DETAILS.description}`,
    `LOCATION:${EVENT_DETAILS.location}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.join("\r\n");
}

export function downloadCalendarIcs(): void {
  const content = buildIcsContent();
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Malavika-Vishnu-Engagement-27Jan2027.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
