// =================== TOKEN BLYNK ===================
const TOKEN_A = "_9IMZRMlY31DEOtVTuSqLOx69aAeIBHm"; // Kolam A
const TOKEN_B = "pC3wgTLU4SBcpRwHN8A3mzXoWVdUvhh7"; // Kolam B
const BLYNK_URL = "https://blynk.cloud/external/api/get";

// =================== FUNGSI TAB ===================
function tampilTab(idKonten, tombolDiKlik) {
  document
    .querySelectorAll(".tab-pane")
    .forEach((panel) => panel.classList.remove("aktif"));
  document
    .querySelectorAll(".tab-button")
    .forEach((btn) => btn.classList.remove("aktif"));
  document.getElementById(idKonten).classList.add("aktif");
  tombolDiKlik.classList.add("aktif");
}

// =================== AMBIL DATA DARI BLYNK ===================
async function getBlynk(token, pin) {
  try {
    const r = await fetch(`${BLYNK_URL}?token=${token}&${pin}`);
    return parseFloat(await r.text());
  } catch (e) {
    console.error(`Gagal ambil data pin ${pin}`, e);
    return 0;
  }
}

// =================== UPDATE DATA KOLAM A ===================
async function updateDataA() {
  const ph = await getBlynk(TOKEN_A, "V1");
  const doVal = await getBlynk(TOKEN_A, "V2");
  const wt = await getBlynk(TOKEN_A, "V3");
  const sal = await getBlynk(TOKEN_A, "V4");
  const at = await getBlynk(TOKEN_A, "V5");
  const hum = await getBlynk(TOKEN_A, "V6");

  document.getElementById("ph_A").innerText = ph.toFixed(2);
  document.getElementById("do_A").innerText = doVal.toFixed(2) + " mg/L";
  document.getElementById("water_temp_A").innerText = wt.toFixed(1) + "°C";
  document.getElementById("salinity_A").innerText = sal.toFixed(0) + " ppm";
  document.getElementById("air_temp").innerText = at.toFixed(1) + "°C";
  document.getElementById("humidity").innerText = hum.toFixed(0) + "%";

  // Update chart
  updateChart(chartPH_DO, ph, doVal);
  updateChart(chartWT_TDS, wt, sal);
}

// =================== UPDATE DATA KOLAM B ===================
async function updateDataB() {
  const ph = await getBlynk(TOKEN_B, "V7");
  const doVal = await getBlynk(TOKEN_B, "V8");
  const wt = await getBlynk(TOKEN_B, "V9");
  const sal = await getBlynk(TOKEN_B, "V10");

  document.getElementById("ph_B").innerText = ph.toFixed(2);
  document.getElementById("do_B").innerText = doVal.toFixed(2) + " mg/L";
  document.getElementById("water_temp_B").innerText = wt.toFixed(1) + "°C";
  document.getElementById("salinity_B").innerText = sal.toFixed(0) + " ppm";

  // Update chart Kolam B
  updateChart(chartPH_DO_B, ph, doVal);
  updateChart(chartWT_TDS_B, wt, sal);

  // Update chart perbandingan
  updateChart(chartPH_Compare, ph_A_data, ph);
  updateChart(chartDO_Compare, do_A_data, doVal);
}

// =================== FUNGSIS MEMPERBARUI CHART ===================
function updateChart(chart, val1, val2) {
  if (!chart.data.datasets) return;

  chart.data.datasets[0].data.push(val1);
  chart.data.datasets[1].data.push(val2);

  // batasi 24 data terakhir
  chart.data.datasets.forEach((ds) => {
    if (ds.data.length > 24) ds.data.shift();
  });

  chart.update();
}

// =================== INISIALISASI CHART ===================
const labels24 = Array.from({ length: 24 }, (_, i) => `${i}h`);

const ph_A_data = Array(24).fill(7);
const do_A_data = Array(24).fill(5);

// Kolam A Charts
const chartPH_DO = new Chart(document.getElementById("chartPH_DO"), {
  type: "line",
  data: {
    labels: labels24,
    datasets: [
      {
        label: "pH",
        data: ph_A_data.slice(),
        borderColor: "#007bff",
        fill: false,
      },
      {
        label: "DO",
        data: do_A_data.slice(),
        borderColor: "#28a745",
        fill: false,
      },
    ],
  },
  options: { responsive: true, plugins: { legend: { position: "top" } } },
});

const chartWT_TDS = new Chart(document.getElementById("chartWT_TDS"), {
  type: "line",
  data: {
    labels: labels24,
    datasets: [
      {
        label: "Suhu Air",
        data: Array(24).fill(26),
        borderColor: "#dc3545",
        fill: false,
      },
      {
        label: "TDS",
        data: Array(24).fill(300),
        borderColor: "#6c757d",
        fill: false,
      },
    ],
  },
  options: { responsive: true, plugins: { legend: { position: "top" } } },
});

// Kolam B Charts
const chartPH_DO_B = new Chart(document.getElementById("chartPH_DO_B"), {
  type: "line",
  data: {
    labels: labels24,
    datasets: [
      {
        label: "pH",
        data: Array(24).fill(7),
        borderColor: "#007bff",
        fill: false,
      },
      {
        label: "DO",
        data: Array(24).fill(5),
        borderColor: "#28a745",
        fill: false,
      },
    ],
  },
  options: { responsive: true, plugins: { legend: { position: "top" } } },
});

const chartWT_TDS_B = new Chart(document.getElementById("chartWT_TDS_B"), {
  type: "line",
  data: {
    labels: labels24,
    datasets: [
      {
        label: "Suhu Air",
        data: Array(24).fill(26),
        borderColor: "#dc3545",
        fill: false,
      },
      {
        label: "TDS",
        data: Array(24).fill(300),
        borderColor: "#6c757d",
        fill: false,
      },
    ],
  },
  options: { responsive: true, plugins: { legend: { position: "top" } } },
});

// Chart Perbandingan
const chartPH_Compare = new Chart(document.getElementById("chartPH_Compare"), {
  type: "line",
  data: {
    labels: labels24,
    datasets: [
      {
        label: "Kolam A",
        data: Array(24).fill(7),
        borderColor: "#007bff",
        fill: false,
      },
      {
        label: "Kolam B",
        data: Array(24).fill(7),
        borderColor: "#28a745",
        fill: false,
      },
    ],
  },
  options: { responsive: true, plugins: { legend: { position: "top" } } },
});

const chartDO_Compare = new Chart(document.getElementById("chartDO_Compare"), {
  type: "line",
  data: {
    labels: labels24,
    datasets: [
      {
        label: "Kolam A",
        data: Array(24).fill(5),
        borderColor: "#007bff",
        fill: false,
      },
      {
        label: "Kolam B",
        data: Array(24).fill(5),
        borderColor: "#28a745",
        fill: false,
      },
    ],
  },
  options: { responsive: true, plugins: { legend: { position: "top" } } },
});

// =================== INTERVAL UPDATE OTOMATIS ===================
updateDataA();
updateDataB();
setInterval(updateDataA, 5000);
setInterval(updateDataB, 5000);
