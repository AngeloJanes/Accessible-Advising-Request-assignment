const form = document.getElementById("form");

const summary = document.getElementById("error-summary");

const summaryList = document.getElementById("error-summary-list");

const fields = ["Id", "email", "meetingType", "Date", "alternateDate"];



function validate(values) {
  const errors = [];

if (!/^\d{8}$/.test(values.Id.trim())) {
  errors.push({ field: "Id", message: "Enter an 8 digit ID." });
}

if (!values.email.trim()) {
  errors.push({ field: "email", message: "Enter your email address." });
} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
  errors.push({ field: "email", message: "Enter a valid email." });
}

if (!values.meetingType) {
  errors.push({ field: "meetingType", message: "Choose a meeting type." });
}

if (!values.Date) {
  errors.push({ field: "Date", message: "Choose a date." });
}

if (values.alternateDate && values.alternateDate <= values.Date) {
  errors.push({ field: "alternateDate", message: "Choose an alternate date later than the first." });
}

return { valid: errors.length === 0, errors: errors };
}

function readValues() {
  const data = new FormData(form);
  const values = {};
for (const field of fields) {
  values[field] = data.get(field) || "";
}
return values;
}

function render(result) {
  for (const field of fields) {
    document.getElementById(field + "Error").textContent = "";
  }
  summaryList.replaceChildren();

  for (const error of result.errors) {
    document.getElementById(error.field + "Error").textContent = "Error";

    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = "#" + error.field;
    link.textContent = error.message;
    item.append(link);
    summaryList.append(item);
  }

  summary.hidden = result.valid;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const result = validate(readValues());
  render(result);
  if (!result.valid) {
    summary.focus();
  }
});