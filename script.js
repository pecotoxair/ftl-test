let tableData = [];

async function loadTable() {
  try {
    const response = await fetch('table.json');
    tableData = await response.json();
    document.getElementById("result").textContent = "Table loaded!";
    document.getElementById("searchBtn").disabled = false;
  } catch(err) {
    console.error("Error loading table:", err);
    document.getElementById("result").textContent = "Failed to load table";
  }
}

function timeToMinutes(timeStr) {
  // timeStr "HH:MM"
  const [h,m] = timeStr.split(":").map(Number);
  return h*60 + m;
}

function findFdpLimit(startTime, sectors) {
  const minutes = timeToMinutes(startTime);

  for (const row of tableData) {
    const [startStr, endStr] = row.start.split("-");
    let startMin = timeToMinutes(startStr);
    let endMin = timeToMinutes(endStr);

    // handle overnight ranges (e.g., 17:00-04:59)
    if (endMin < startMin) endMin += 24*60;

    let checkMin = minutes;
    if (checkMin < startMin) checkMin += 24*60;

    if (checkMin >= startMin && checkMin <= endMin) {
      return row[sectors];
    }
  }
  return "Not found";
}

document.getElementById("searchBtn").addEventListener("click", () => {
  const time = document.getElementById("fdpTime").value;
  const sectors = document.getElementById("sectors").value;
  if (!tableData.length) {
    document.getElementById("result").textContent = "Table not loaded yet";
    return;
  }
  const result = findFdpLimit(time, sectors);
  document.getElementById("result").textContent = `FDP limit: ${result}`;
});

loadTable();
