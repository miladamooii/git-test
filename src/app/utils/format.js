const MONTHS = [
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
  "December",
];

// 1234567 -> "1,234,567"
export function formatNumber(value) {
  return value.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
}

// "2021-03-12" -> "12 March 2021"
export function formatDate(dateString) {
  const date = new Date(`${dateString}T00:00:00`);

  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

// 149 -> "2h 29min"
export function formatRuntime(duration) {
  return `${parseInt(duration / 60, 10)}h ${parseInt(duration % 60, 10)}min`;
}

// Keeps summaries to `limit` characters, cutting at the last whole word.
export function truncateOverview(overview, limit = 200) {
  if (overview.length <= limit) return overview;

  const lastPosition = overview.substring(0, limit - 1).lastIndexOf(" ");
  return overview.substring(0, lastPosition).concat("...");
}

// "1990-05-20" -> 36
export function calculateAge(birthday) {
  const birthdayDate = new Date(birthday),
    ageDifference = Date.now() - birthdayDate.getTime(),
    ageDate = new Date(ageDifference);

  return Math.abs(ageDate.getUTCFullYear() - 1970);
}
