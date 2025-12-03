// Напишіть функцію, яка обчислює вік на основі заданої дати народження.

function calculateAge(dateOfBirth) {
  const birth = new Date(dateOfBirth);
  const today = new Date();

  const age = today.getFullYear() - birth.getFullYear();
  const birthMonth = birth.getMonth();
  const todaysMonth = today.getMonth();
  const birthDay = birth.getDate();
  const todaysDay = today.getDate();

  if (
    todaysMonth < birthMonth ||
    (todaysMonth === birthMonth && todaysDay < birthDay)
  ) {
    age--;
  }

  return age;
}

console.log(calculateAge("2010-06-24"));
console.log(calculateAge("2027-06-24"));

// Напишіть функцію, яка визначає, чи є заданий рік високосним

function isLeapYear(year) {
  return (year % 4 == 0 && year % 100 != 0) || year % 400 == 0 ? true : false;
}

console.log(isLeapYear(2023));

// Напишіть функцію, яка обчислює кількість робочих днів між двома заданими
//  датами (не включаючи вихідні та святкові дні)

function workingDays(startDay, endDay) {
  const start = new Date(startDay);
  const end = new Date(endDay);

  const newStart = new Date(start);

  let workDays = 0;
  while (newStart <= end) {
    const day = newStart.getDay();
    if (day !== 0 && day !== 6) {
      workDays++;
    }
    newStart.setDate(newStart.getDate() + 1);
  }
  return workDays;
}

console.log(workingDays("2025-12-02", "2025-12-06"));
// вівторок - субот не враховуючи

// Додайте стилі до сторінки, щоб вона виглядала привабливо та зручно для користувача.
// Використовуйте CSS для визначення кольорів, шрифтів, відступів та інших елементів дизайну.
// Використовуючи JavaScript, напишіть функції, які будуть відповідати за наступне:
// Отримання поточної дати та її відображення в блоку на сторінці.
// Обробка події натискання на кнопку підтвердження.
// Отримання значення, введеного в полі форми, та перевірка його на валідність.
// Виконання різних операцій над датами
//  (наприклад, обчислення різниці між двома датами, додавання певної кількості днів до введеної дати тощо)
//   та відображення результату в блоку на сторінці.
// Забезпечте взаємодію користувача зі сторінкою: можливість вводити нові дати,
//  натискати кнопку підтвердження та отримувати результати операцій над датами.
// Додайте анімаційні ефекти до сторінки, якщо бажаєте, для покращення її візуальної привабливості.

const submitBtn = document.getElementById("submitBtn");
const showDiffBtn = document.getElementById("showDifference");
const firstDate = document.getElementById("date1");
const secondDate = document.getElementById("date2");
const firstDateText = document.getElementById("firstDateText");
const secondDateText = document.getElementById("secondDateText");
const diffResultText = document.getElementById("diffResult");

function showDate(firstDate, secondDate) {
  const start = new Date(firstDate.value);
  const end = new Date(secondDate.value);
  if (isNaN(start) || isNaN(end)) {
    firstDateText.textContent = "Введіть правильно дати!";
    secondDateText.textContent = "Введіть правильно дати!";
    return;
  } else if (isNaN(end)) {
    return (secondDateText.textContent = "Введіть правильно дати!");
  } else if (isNaN(start)) {
    firstDateText.textContent = "Введіть правильно дати!";
  }

  const yearStart = start.getFullYear();
  const monthStart = start.getMonth();
  const daysStart = start.getDay();
  const hoursStart = start.getHours();

  const yearEnd = end.getFullYear();
  const monthEnd = end.getMonth();
  const daysEnd = end.getDay();
  const hoursEnd = end.getHours();

  firstDateText.textContent = `${yearStart}р. ${monthStart}м. ${daysStart}д. ${hoursStart}год.`;
  secondDateText.textContent = `${yearEnd}р. ${monthEnd}м. ${daysEnd}д. ${hoursEnd}год.`;
}

function showDifference(firstDate, secondDate) {
  const start = new Date(firstDate.value);
  const end = new Date(secondDate.value);
  if (isNaN(start) || isNaN(end)) {
    return (diffResultText.textContent = "Введіть правильно дати!");
  }
  const difference = end - start;

  const weeksDiff = Math.round(difference / (1000 * 60 * 60 * 24 * 7));
  const daysDiff = Math.round(difference / (1000 * 60 * 60 * 24));
  const monthDiff = Math.round(daysDiff / 30.44);
  const yearsDiff = Math.round(daysDiff / 365.25);

  diffResultText.textContent = `Різниця: ${yearsDiff}р. ${monthDiff}м. ${weeksDiff}тиж. ${daysDiff} днів`;
}

showDiffBtn.addEventListener("click", () => {
  return showDifference(firstDate, secondDate);
});

submitBtn.addEventListener("click", () => {
  return showDate(firstDate, secondDate);
});
