const params = new URLSearchParams(window.location.search);
const from = params.get("from") || "—";
const to = params.get("to") || "—";
const date = params.get("date") || new Date().toISOString().slice(0, 10);
const time = params.get("time") || "08:00";
const pricePerSeat = Number(params.get("price") || 22);
const tripId = params.get("trip") || "TT-102";
const driverName = params.get("driver") || "—";
const driverRating = params.get("rating") || "—";
const regNumber = params.get("reg") || "—";
const driverAvatar = params.get("avatar") || "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=300&q=80";

const seatMap = document.getElementById("seat-map");
const selectedSeatsDisplay = document.getElementById("selected-seats");
const priceDisplay = document.getElementById("price-total");
const msg = document.getElementById("msg");
const confirmBtn = document.getElementById("confirm-btn");
const tripTitle = document.getElementById("trip-title");
const tripMeta = document.getElementById("trip-meta");

const fromEl = document.getElementById("from-label");
const toEl = document.getElementById("to-label");
const dateEl = document.getElementById("date-label");
const timeEl = document.getElementById("time-label");
const driverNameEl = document.getElementById("driver-name");
const driverRatingEl = document.getElementById("driver-rating");
const driverRegEl = document.getElementById("driver-reg");
const driverInfoEl = document.getElementById("driver-info");
const driverAvatarEl = document.getElementById("driver-avatar");
const driverExpEl = document.getElementById("driver-experience");


const layoutSize = 9;
const driverSeat = 1;
const bookedSeats = new Set([4, 7]); 
let selectedSeats = [];

function formatDate(d) {
    try {
        return new Date(d).toLocaleDateString("ar-TN", { weekday: "short", month: "short", day: "numeric" });
    } catch (_) {
        return d;
    }
}

function hydrateTripSummary() {
    tripTitle.textContent = `رحلات من ${from} إلى ${to}`;
    tripMeta.textContent = `رحلة ${tripId} بتاريخ ${formatDate(date)} - الإقلاع ${time}`;
    fromEl.textContent = from;
    toEl.textContent = to;
    dateEl.textContent = formatDate(date);
    timeEl.textContent = time;
    driverNameEl.textContent = driverName;
    driverRatingEl.textContent = `التقييم: ${driverRating} / 5`;
    driverRegEl.textContent = `رقم اللواج: ${regNumber}`;
    driverInfoEl.textContent = "خبرة ميدانية، سلوك مهني، وتحكم في المسار.";
    driverAvatarEl.src = driverAvatar;
    driverAvatarEl.alt = `صورة السائق ${driverName}`;
    driverExpEl.textContent = "خبرة 6 سنوات";
    updatePrice();
}

function createSeat(num) {
    const seat = document.createElement("button");
    seat.type = "button";
    seat.className = "seat";
    seat.textContent = num === driverSeat ? "سائق" : num;

    if (num === driverSeat) {
        seat.classList.add("driver");
        seat.disabled = true;
    } else if (bookedSeats.has(num)) {
        seat.classList.add("booked");
        seat.disabled = true;
    }

    seat.addEventListener("click", () => toggleSeat(num, seat));
    return seat;
}

function renderSeats() {
    seatMap.innerHTML = "";
    for (let i = 1; i <= layoutSize; i++) {
        const seat = createSeat(i);
        seatMap.appendChild(seat);
    }
}

function toggleSeat(num, seatEl) {
    if (seatEl.disabled) return;

    const alreadySelected = selectedSeats.includes(num);
    selectedSeats = alreadySelected
        ? selectedSeats.filter(x => x !== num)
        : [...selectedSeats, num];

    seatEl.classList.toggle("selected", !alreadySelected);
    updateSelectedLabel();
    updatePrice();
    hideMessage();
}

function updateSelectedLabel() {
    selectedSeatsDisplay.textContent = selectedSeats.length ? selectedSeats.join(", ") : "---";
}

function updatePrice() {
    const total = selectedSeats.length * pricePerSeat;
    priceDisplay.textContent = selectedSeats.length ? `${total} د.ت` : "—";
}

function showMessage(text, variant = "info") {
    msg.textContent = text;
    msg.className = `toast ${variant}`;
}

function hideMessage() {
    msg.textContent = "";
    msg.className = "toast";
}

confirmBtn.addEventListener("click", () => {
    if (!selectedSeats.length) {
        showMessage("اختر مقعداً واحداً على الأقل لإتمام الحجز.", "warning");
        return;
    }

    showMessage(
        `تم تأكيد حجزك لمقاعد: ${selectedSeats.join(", ")}. سنرسل تفاصيل الدفع إلى بريدك.`,
        "success"
    );
    selectedSeats = [];
    updateSelectedLabel();
    updatePrice();
    seatMap.querySelectorAll(".seat.selected").forEach(seat => seat.classList.remove("selected"));
});

hydrateTripSummary();
renderSeats();
