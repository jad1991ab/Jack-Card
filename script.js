let availabilityStatus = document.getElementById("availability_status");
let ConvertStatusBtn = document.getElementById("ConvertStatus_btn");
let jobTitle = document.getElementById("job_title");

let modeBtn = document.getElementById("theme_btn");

function changeStatus() {
  if (availabilityStatus.textContent === "Available Now") {
    availabilityStatus.textContent = "Busy Now";
    ConvertStatusBtn.textContent = "Convert to Available ";

    availabilityStatus.classList.add("busy_Status");
    jobTitle.classList.add("busy_Status");
  } else {
    availabilityStatus.textContent = "Available Now";
    ConvertStatusBtn.textContent = "Convert to Busy ";

    availabilityStatus.classList.remove("busy_Status");
    jobTitle.classList.remove("busy_Status");
  }
}

ConvertStatusBtn.addEventListener("click", changeStatus);

function changeTheme() {
  if (modeBtn.textContent === "Dark mode") {
    document.body.classList.add("dark");
    modeBtn.textContent = "Light mode";
  } else {
    document.body.classList.remove("dark");
    modeBtn.textContent = "Dark mode";
  }
}

modeBtn.addEventListener("click", changeTheme);
