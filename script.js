let monitoring = false;
let timer = null;
let alertCount = 0;

let records = [];

let readings = {
    activity: [],
    labels: []
};


// CHART

const chart = new Chart(
    document.getElementById("activityChart"),
    {
        type: "line",

        data: {
            labels: readings.labels,

            datasets: [{
                label: "Activity Index (%)",
                data: readings.activity,
                borderColor: "#218c58",
                backgroundColor: "rgba(33,140,88,0.12)",
                fill: true,
                tension: 0.4
            }]
        },

        options: {
            responsive: true,
            scales: {
                y: {
                    min: 0,
                    max: 100
                }
            }
        }
    }
);


// TOAST

function toast(message) {

    let box = document.getElementById("toast");

    box.innerText = message;
    box.classList.add("show");

    setTimeout(() => {
        box.classList.remove("show");
    }, 2500);
}


// START

function startMonitoring() {

    if (monitoring) {
        toast("Monitoring is already active.");
        return;
    }

    monitoring = true;

    document.getElementById("liveStatus").innerText =
        "● MONITORING";

    toast("Demo monitoring started.");

    checkActivity();

    timer = setInterval(
        checkActivity,
        Number(document.getElementById("interval").value)
    );
}


// STOP

function stopMonitoring() {

    monitoring = false;

    clearInterval(timer);

    document.getElementById("liveStatus").innerText =
        "● OFFLINE";

    document.getElementById("monitorText").innerText =
        "Monitoring Stopped";

    toast("Monitoring stopped.");
}


// SAMPLE DATA

function checkActivity() {

    let activity = Math.floor(Math.random() * 100);

    let sound = Math.floor(Math.random() * 50);

    let temperature =
        (25 + Math.random() * 8).toFixed(1);

    let humidity =
        Math.floor(45 + Math.random() * 40);

    let time = new Date().toLocaleTimeString();

    document.getElementById("activity").innerText =
        activity + "%";

    document.getElementById("sound").innerText =
        sound;

    document.getElementById("temperature").innerText =
        temperature + "°C";

    document.getElementById("humidity").innerText =
        humidity + "%";

    document.getElementById("envTemp").innerText =
        temperature + "°C";

    document.getElementById("envSound").innerText =
        sound;

    document.getElementById("progressBar").style.width =
        activity + "%";


    let status = activity > 70
        ? "Higher Activity"
        : "Normal Activity";

    document.getElementById("monitorText").innerText =
        status;

    document.getElementById("monitorDescription").innerText =
        "Sample activity: " + activity + "%";


    if (activity > 70) {

        alertCount++;

        document.getElementById("alertCount").innerText =
            alertCount;

        document.getElementById("monitorDescription").innerText =
            "Higher demo activity reading. Observe without disturbing wildlife.";

        toast("Higher activity sample recorded.");
    }


    // CHART UPDATE

    readings.labels.push(time);

    readings.activity.push(activity);

    if (readings.labels.length > 20) {

        readings.labels.shift();
        readings.activity.shift();

    }

    chart.update();


    // HISTORY

    let record = {
        time,
        activity,
        sound,
        temperature,
        status
    };

    records.unshift(record);

    displayHistory();

    generateInsight();
}


// REFRESH

function refreshData() {

    checkActivity();

    toast("Demo readings refreshed.");
}


// HISTORY DISPLAY

function displayHistory() {

    let table = document.getElementById("historyTable");

    let search = document.getElementById("searchHistory")
        .value.toLowerCase();

    table.innerHTML = "";

    records
        .filter(record =>
            record.status.toLowerCase().includes(search) ||
            record.time.toLowerCase().includes(search)
        )
        .forEach(record => {

            let row = table.insertRow();

            row.innerHTML = `
                <td>${record.time}</td>
                <td>${record.activity}%</td>
                <td>${record.sound}</td>
                <td>${record.temperature}°C</td>
                <td>${record.status}</td>
            `;

        });

}


function searchHistory() {
    displayHistory();
}


function clearHistory() {

    records = [];

    displayHistory();

    toast("History cleared.");
}


// LOCATION

function saveLocation() {

    let location = document
        .getElementById("locationInput").value.trim();

    if (!location) {

        toast("Please enter a location.");

        return;
    }

    document.getElementById("locationName").innerText =
        location;

    toast("Monitoring station saved.");
}


// AI INSIGHT

function generateInsight() {

    if (records.length === 0) {

        document.getElementById("aiInsight").innerText =
            "No readings available yet.";

        return;
    }

    let latest = records[0];

    let message = latest.activity > 70
        ? "The latest simulated activity score is elevated. Continue observing from a safe distance. This is not a verified bat detection."
        : "The latest simulated activity score is relatively low. Continue collecting observations to identify patterns.";

    document.getElementById("aiInsight").innerText =
        message;

}


// CSV REPORT

function downloadReport() {

    if (records.length === 0) {

        toast("No records available to download.");

        return;
    }

    let csv = "Time,Activity,Sound,Temperature,Status\n";

    records.forEach(record => {

        csv += `${record.time},${record.activity},${record.sound},${record.temperature},${record.status}\n`;

    });

    let blob = new Blob([csv], {
        type: "text/csv"
    });

    let url = URL.createObjectURL(blob);

    let link = document.createElement("a");

    link.href = url;
    link.download = "BAT-SENSE-report.csv";

    link.click();

    URL.revokeObjectURL(url);

    toast("CSV report downloaded.");
}


// SETTINGS

function applySettings() {

    if (monitoring) {

        clearInterval(timer);

        timer = setInterval(
            checkActivity,
            Number(document.getElementById("interval").value)
        );

    }

    toast("Settings applied.");
}


// DARK MODE

function toggleTheme() {

    document.body.classList.toggle("dark");

    toast("Dashboard theme changed.");
}


// NOTIFICATIONS

function showNotifications() {

    if (records.length === 0) {

        toast("No notifications available.");

    } else {

        toast("You have " + alertCount + " high-activity alerts.");

    }

}


// CHART FILTER

function changeChart() {

    let limit = Number(
        document.getElementById("chartFilter").value
    );

    chart.data.labels =
        readings.labels.slice(-limit);

    chart.data.datasets[0].data =
        readings.activity.slice(-limit);

    chart.update();

}