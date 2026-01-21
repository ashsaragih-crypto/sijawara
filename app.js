function login() {
  localStorage.setItem("login", "yes");
  window.location.href = "dashboard.html";
}

function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}

function ambilLokasi() {
  navigator.geolocation.getCurrentPosition(pos => {
    document.getElementById("lokasi").innerText =
      "Lat: " + pos.coords.latitude + ", Long: " + pos.coords.longitude;
  });
}

function simpanAktivitas() {
  alert("Aktivitas tersimpan (dummy)");
}
