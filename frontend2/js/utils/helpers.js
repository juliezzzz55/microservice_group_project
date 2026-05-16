export const sleep = ms => new Promise(r => setTimeout(r, ms));

export const capitalize = s => s.charAt(0).toUpperCase() + s.slice(1);

export function formatDateFr(date) {
    return new Date(date).toLocaleDateString('fr-CH');
}
