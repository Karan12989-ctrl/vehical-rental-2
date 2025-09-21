// ========= Customer Functions =========
function renderVehicles() {
  const list = document.getElementById("vehicle-list");
  if (!list) return;

  list.innerHTML = '';
  vehicles.forEach(v => {
    const div = document.createElement("div");
    div.className = "vehicle-card";
    div.innerHTML = `
      <img src="${v.img}" alt="${v.model}" class="vehicle-img">
      <h3>${v.model}</h3>
      <p><b>Plate:</b> ${v.plate}</p>
      <p><b>Type:</b> ${v.type}</p>
      <p><b>Mileage:</b> ${v.avg}</p>
      <p><b>Rate:</b> ₹${v.rate}/hr</p>
      <p><b>Available:</b> ${v.available}</p>
      <button onclick="openBooking(${v.id})" ${v.available===0?'disabled':''}>Book Now</button>
    `;
    list.appendChild(div);
  });
}

function openBooking(id) {
  const modal = document.getElementById("booking-modal");
  modal.setAttribute("aria-hidden", "false");
  const vehicleSelect = document.getElementById("vehicleSelect");
  vehicleSelect.innerHTML = '';
  vehicles.forEach(v => {
    const opt = document.createElement("option");
    opt.value = v.id;
    opt.textContent = `${v.model} (₹${v.rate}/hr)`;
    if (v.id === id) opt.selected = true;
    vehicleSelect.appendChild(opt);
  });
}

document.getElementById("close-modal")?.addEventListener("click", ()=>{
  document.getElementById("booking-modal").setAttribute("aria-hidden","true");
});

document.getElementById("booking-form")?.addEventListener("submit", e=>{
  e.preventDefault();
  const name = document.getElementById("customerName").value;
  const mobile = document.getElementById("customerMobile").value;
  const email = document.getElementById("customerEmail").value;
  const dl = document.getElementById("customerDL").value;
  const vehicleId = parseInt(document.getElementById("vehicleSelect").value);
  const start = new Date(document.getElementById("startDate").value);
  const end = new Date(document.getElementById("endDate").value);

  if (end <= start) {
    alert("End date must be after start date!");
    return;
  }

  const hours = Math.ceil((end-start)/36e5);
  const vehicle = vehicles.find(v=>v.id===vehicleId);
  if (vehicle.available<=0) {
    alert("Vehicle not available!");
    return;
  }

  const cost = hours * vehicle.rate;
  bookings.push({ customer:name, mobile, email, dl, vehicle, start, end, cost });

  vehicle.available--;
  renderVehicles();
  alert("Booking Confirmed! Total: ₹"+cost);
  document.getElementById("booking-modal").setAttribute("aria-hidden","true");
});

// ========= Admin Functions =========
function renderBookings() {
  const bookingListTbody = document.getElementById('booking-list');
  if (!bookingListTbody) return;

  bookingListTbody.innerHTML = '';
  bookings.forEach((b, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${b.customer}</td>
      <td>${b.mobile}</td>
      <td>${b.email}</td>
      <td>${b.dl}</td>
      <td>${b.vehicle.model} (${b.vehicle.plate})</td>
      <td>${b.start.toLocaleString()}</td>
      <td>${b.end.toLocaleString()}</td>
      <td>₹${b.cost}</td>
      <td><button onclick="deleteBooking(${i})">Delete</button></td>
    `;
    bookingListTbody.appendChild(tr);
  });
}

function deleteBooking(index) {
  const booking = bookings[index];
  const vehicle = vehicles.find(v=>v.id===booking.vehicle.id);
  if (vehicle) vehicle.available++;
  bookings.splice(index, 1);
  renderBookings();
  renderVehicles();
}

// ========= Auto Init =========
window.onload = function(){
  renderVehicles();
  renderBookings();
};
