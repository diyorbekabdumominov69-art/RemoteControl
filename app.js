
"use strict";

const deviceInput = document.getElementById("deviceId");
const connectBtn = document.getElementById("connectBtn");
const statusText = document.getElementById("connectionStatus");

const deviceStatus = document.getElementById("deviceStatus");
const deviceName = document.getElementById("deviceName");
const networkStatus = document.getElementById("networkStatus");

let connectionRequested = false;

function setStatus(message) {
  statusText.textContent = message;
}

function requestConnection() {
  const deviceId = deviceInput.value.trim();

  if (!deviceId) {
    setStatus("● Qurilma ID kiriting");
    deviceInput.focus();
    return;
  }

  if (deviceId.length > 64) {
    setStatus("● Qurilma ID juda uzun");
    return;
  }

  connectionRequested = true;

  setStatus("● Ulanish serveri hali sozlanmagan");
  deviceStatus.textContent = "Kutilmoqda";
  deviceName.textContent = deviceId;
  networkStatus.textContent = "Server kerak";

  console.log("Connection request prepared:", deviceId);
}

function disconnect() {
  connectionRequested = false;

  setStatus("● Sessiya faol emas");
  deviceStatus.textContent = "Offline";
  deviceName.textContent = "Noma’lum";
  networkStatus.textContent = "Ulanmagan";
}

connectBtn.addEventListener("click", requestConnection);

deviceInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    requestConnection();
  }
});

window.addEventListener("online", () => {
  if (!connectionRequested) {
    setStatus("● Internet mavjud, server ulanmagan");
  }
});

window.addEventListener("offline", () => {
  setStatus("● Internet uzildi");
  networkStatus.textContent = "Offline";
});

console.log("RemoteControl interface loaded.");
