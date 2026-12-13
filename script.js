const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

/**
 * year年month月の第nth weekday曜日の日付（日）を返す。存在しなければ null。
 * weekday: 0=日曜 ... 6=土曜
 */
function findNthWeekday(year, month, nth, weekday) {
  const first = new Date(year, month - 1, 1);
  first.setFullYear(year); // 0〜99年が1900年代に解釈されるのを防ぐ
  const firstWeekday = first.getDay();
  const offset = (weekday - firstWeekday + 7) % 7;
  const day = 1 + offset + (nth - 1) * 7;

  const last = new Date(year, month, 0);
  last.setFullYear(year, month, 0);
  const daysInMonth = last.getDate();

  return day <= daysInMonth ? day : null;
}

const form = document.getElementById("search-form");
const yearInput = document.getElementById("year");
const monthSelect = document.getElementById("month");
const nthSelect = document.getElementById("nth");
const weekdaySelect = document.getElementById("weekday");
const result = document.getElementById("result");

// 初期値：今日の年・月
const today = new Date();
yearInput.value = today.getFullYear();
for (let m = 1; m <= 12; m++) {
  const opt = document.createElement("option");
  opt.value = m;
  opt.textContent = m;
  if (m === today.getMonth() + 1) opt.selected = true;
  monthSelect.appendChild(opt);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const year = Number(yearInput.value);
  const month = Number(monthSelect.value);
  const nth = Number(nthSelect.value);
  const weekday = Number(weekdaySelect.value);
  const label = `${year}年${month}月の第${nth}${WEEKDAYS[weekday]}曜日`;

  const day = findNthWeekday(year, month, nth, weekday);

  if (day === null) {
    result.textContent = `${label}はありません。`;
    result.classList.add("error");
  } else {
    result.textContent = `${label}は ${year}年${month}月${day}日 です`;
    result.classList.remove("error");
  }
});
