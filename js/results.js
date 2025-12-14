const params = new URLSearchParams(window.location.search);
const from = params.get("from") || "—";
const to = params.get("to") || "—";
const date = params.get("date") || new Date().toISOString().slice(0, 10);
const pax = params.get("p") || "1";

const trips = [
    { id: "TT-102", depart: "07:45", arrive: "09:10", duration: "1س 25د", type: "express", price: 9.5, seats: 6, driver: "سامي بن يوسف", rating: "4.8", reg: "1245 تونس 378", avatar: "images/man1.jpg" },
    { id: "TT-204", depart: "10:00", arrive: "11:20", duration: "1س 20د", type: "standard", price: 13, seats: 5, driver: "أمير دربال", rating: "4.7", reg: "8321 تونس 914", avatar: "images/man2.jpg" },
    { id: "TT-305", depart: "13:15", arrive: "14:40", duration: "1س 25د", type: "express", price: 13, seats: 4, driver: "مالك العبيدي", rating: "4.9", reg: "4523 تونس 267", avatar: "images/man3.jpeg" },
    { id: "TT-407", depart: "16:30", arrive: "17:55", duration: "1س 25د", type: "evening", price: 8.5, seats: 3, driver: "وداد الورفلي", rating: "4.6", reg: "0912 تونس 774", avatar: "images/man4.jpg" },
    { id: "TT-509", depart: "19:10", arrive: "20:35", duration: "1س 25د", type: "evening", price: 15, seats: 2, driver: "زياد قلال", rating: "4.5", reg: "6678 تونس 332", avatar: "images/man5.jpg" }
];

const titleEl = document.getElementById("search-title");
const subtitleEl = document.getElementById("search-subtitle");
const fromEl = document.getElementById("from-label");
const toEl = document.getElementById("to-label");
const dateEl = document.getElementById("date-label");
const paxEl = document.getElementById("pax-label");
const resultsEl = document.getElementById("results");
const countBadge = document.getElementById("count-badge");
const filterButtons = document.querySelectorAll(".chip-filter");

function formatDate(d) {
    try {
        return new Date(d).toLocaleDateString("ar-TN", { weekday: "short", month: "short", day: "numeric" });
    } catch (_) {
        return d;
    }
}

function hydrateSummary() {
    titleEl.textContent = `رحلات من ${from} إلى ${to}`;
    subtitleEl.textContent = `اختر أفضل توقيت لرحلتك بتاريخ ${formatDate(date)} لعدد ${pax} مقاعد (لواج 9 مقاعد شامل السائق).`;
    fromEl.textContent = from;
    toEl.textContent = to;
    dateEl.textContent = formatDate(date);
    paxEl.textContent = pax;
}

function filterTrips(key) {
    return trips.filter(trip => {
        const hour = parseInt(trip.depart.split(":")[0], 10);
        if (key === "morning") return hour < 12;
        if (key === "evening") return hour >= 16;
        if (key === "express") return trip.type === "express";
        return true;
    });
}

function renderTrips(list) {
    resultsEl.innerHTML = "";
    list.forEach(trip => {
        const card = document.createElement("article");
        card.className = "card trip-card";

        card.innerHTML = `
            <div class="trip-main">
                <div>
                    <p class="eyebrow">${trip.id}</p>
                    <h4>${to} → ${from}</h4>
                    <div class="trip-times">
                        <span class="time">${trip.depart}</span>
                        <span class="dash">—</span>
                        <span class="time">${trip.arrive}</span>
                        <span class="duration">${trip.duration}</span>
                    </div>
                </div>
                <div class="trip-meta">
                    <span class="badge ${trip.type === "express" ? "info" : "success"}">
                        ${trip.type === "express" ? "سريع" : "قياسي"}
                    </span>
                    <span class="muted">مقاعد متبقية: ${trip.seats} / 8</span>
                    <div class="driver-snippet">
                        <img src="${trip.avatar}" alt="السائق ${trip.driver}" loading="lazy">
                        <div>
                            <strong>${trip.driver}</strong>
                            <p class="muted">تقييم ${trip.rating} · ${trip.reg}</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="trip-actions">
                <div class="price">
                    <small>ابتداءً من</small>
                    <strong>${trip.price} د.ت</strong>
                </div>
                <a class="primary-btn" href="reserve.html?trip=${trip.id}&from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${encodeURIComponent(date)}&time=${trip.depart}&price=${trip.price}&driver=${encodeURIComponent(trip.driver)}&rating=${trip.rating}&reg=${trip.reg}&avatar=${encodeURIComponent(trip.avatar)}">حجز</a>
            </div>
        `;

        resultsEl.appendChild(card);
    });

    countBadge.textContent = `${list.length} رحلة`;
}

function setActiveFilter(activeKey) {
    filterButtons.forEach(btn => {
        if (btn.dataset.filter === activeKey) btn.classList.add("active");
        else btn.classList.remove("active");
    });
}

function initFilters() {
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const key = btn.dataset.filter;
            setActiveFilter(key);
            renderTrips(filterTrips(key));
        });
    });
}

hydrateSummary();
initFilters();
renderTrips(filterTrips("all"));
