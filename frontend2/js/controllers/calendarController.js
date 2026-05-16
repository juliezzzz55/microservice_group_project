import { renderCalendar } from '../views/calendarView.js?v=20260428';

export let calendarDate = new Date(2026, 3, 1);

export function changeMonth(delta) {
    calendarDate = new Date(calendarDate.getFullYear(), calendarDate.getMonth() + delta, 1);
    renderCalendar(calendarDate);
}
