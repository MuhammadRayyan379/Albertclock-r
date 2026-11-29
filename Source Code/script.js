var count = localStorage.getItem("visitorCount");
if (count === null) {
    count = 1;
} else {
    count = parseInt(count) + 1;
}
localStorage.setItem("visitorCount", count);
var vEl = document.getElementById("visitorCount");
if (vEl) {
    vEl.textContent = count;
}

function filter(name) {
    let btns = document.querySelectorAll(".tabs button");
    for (let j = 0; j < btns.length; j++) {
        btns[j].classList.remove("active");
        if (btns[j].innerText.toLowerCase().includes(name)) {
            btns[j].classList.add("active");
        }
    }

    let cards = document.getElementsByClassName("box");
    for (let i = 0; i < cards.length; i++) {
        if (name == "all" || cards[i].classList.contains(name)) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
}

let params = new URLSearchParams(window.location.search);
let cat = params.get("category");
if (cat) {
    filter(cat);
}

let watchData = {
    "Omega": { move: "Mechanical Automatic", water: "100m", year: "1968", war: "2 Years" },
    "Longines": { move: "Manual Hand-Wind", water: "50m", year: "1972", war: "2 Years" },
    "Tissot": { move: "Automatic", water: "50m", year: "1975", war: "2 Years" },
    "Hamilton": { move: "Manual Wind", water: "50m", year: "1965", war: "2 Years" },
    "Seiko": { move: "Automatic Mechanical", water: "70m", year: "1978", war: "2 Years" },
    "Bulova": { move: "Tuning Fork Quartz", water: "30m", year: "1971", war: "2 Years" },
    "Tudor": { move: "Self-Winding Automatic", water: "100m", year: "1969", war: "2 Years" },
    "Zenith": { move: "El Primero Automatic", water: "100m", year: "1970", war: "2 Years" },
    "Universal Geneve": { move: "Micro-Rotor Automatic", water: "50m", year: "1966", war: "2 Years" },
    "Enicar": { move: "Manual Hand-Wind", water: "30m", year: "1964", war: "2 Years" },
    "Wittnauer": { move: "Mechanical Hand-Wind", water: "30m", year: "1967", war: "2 Years" },
    "Elgin": { move: "Vintage Manual", water: "30m", year: "1958", war: "2 Years" },

    "Rolex": { move: "Calibre 3235 Automatic", water: "300m", year: "2023", war: "5 Years International" },
    "Patek Philippe": { move: "Self-Winding Mechanical", water: "120m", year: "2024", war: "5 Years International" },
    "Audemars Piguet": { move: "Automatic Calibre 4302", water: "50m", year: "2023", war: "5 Years International" },
    "Cartier": { move: "Automatic 1847 MC", water: "100m", year: "2023", war: "5 Years International" },
    "TAG Heuer": { move: "Calibre 5 Automatic", water: "100m", year: "2024", war: "3 Years International" },
    "Breitling": { move: "Breitling 01 Automatic", water: "200m", year: "2023", war: "5 Years International" },
    "Vacheron Constantin": { move: "Calibre 5100 Automatic", water: "150m", year: "2024", war: "5 Years International" },
    "Hublot": { move: "HUB1280 UNICO Automatic", water: "100m", year: "2024", war: "4 Years International" },
    "IWC Schaffhausen": { move: "IWC Calibre 82110", water: "60m", year: "2023", war: "5 Years International" },
    "Jaeger-LeCoultre": { move: "Calibre 899 Automatic", water: "100m", year: "2024", war: "5 Years International" },

    "Apple Watch": { move: "Digital S9 SiP Processor", water: "50m WR", year: "2024", war: "1 Year Official" },
    "Apple": { move: "Digital S9 SiP Processor", water: "50m WR", year: "2024", war: "1 Year Official" },
    "Samsung Galaxy Watch": { move: "Exynos W930 Dual-Core", water: "50m IP68", year: "2024", war: "1 Year Official" },
    "Samsung": { move: "Exynos W930 Dual-Core", water: "50m IP68", year: "2024", war: "1 Year Official" },
    "Garmin": { move: "Garmin Smart Sensor System", water: "100m WR", year: "2024", war: "2 Years Official" },
    "Fossil": { move: "Wear OS Qualcomm 4100+", water: "30m WR", year: "2023", war: "2 Years Official" },
    "Michael Kors": { move: "Wear OS Smart Digital", water: "30m WR", year: "2023", war: "2 Years Official" },
    "Citizen Eco-Drive": { move: "Solar Powered Quartz", water: "100m WR", year: "2024", war: "5 Years Official" },
    "Huawei": { move: "HarmonyOS Dual-Chip", water: "50m WR", year: "2024", war: "1 Year Official" },
    "Google": { move: "Google Tensor Smart SoC", water: "50m WR", year: "2024", war: "1 Year Official" },
    "Fitbit": { move: "Fitbit Health Tracking SoC", water: "50m WR", year: "2024", war: "1 Year Official" }
};

function openModal(btn) {
    let box = btn.parentElement;
    let brand = box.querySelector("h3").innerText;
    let price = box.querySelector(".price").innerText;
    let img = box.querySelector("img").src;

    document.getElementById("mBrand").innerText = brand;
    document.getElementById("mPrice").innerText = price;
    document.getElementById("mImg").src = img;

    if (watchData[brand]) {
        document.getElementById("mMove").innerText = watchData[brand].move;
        document.getElementById("mWater").innerText = watchData[brand].water;
        document.getElementById("mYear").innerText = watchData[brand].year;
        document.getElementById("mWar").innerText = watchData[brand].war;
    }

    var mEl = document.getElementById("watchModal");
    if (mEl) {
        var modal = bootstrap.Modal.getInstance(mEl) || new bootstrap.Modal(mEl);
        modal.show();
    }
}

function closeModal() {
    var mEl = document.getElementById("watchModal");
    if (mEl) {
        var modal = bootstrap.Modal.getInstance(mEl);
        if (modal) {
            modal.hide();
        }
    }
}

function buyNow() {
    var brand = document.getElementById("mBrand").innerText;
    var price = document.getElementById("mPrice").innerText;
    var confirmed = confirm("Buy " + brand + " for " + price + "?\n\nYou will be redirected to our contact page to complete your order.");
    if (confirmed) {
        window.location.href = "contact.html";
    }
}

function bookWatch() {
    var brand = document.getElementById("mBrand").innerText;
    alert("Appointment booked for: " + brand + "\n\nOur team will contact you shortly to confirm your appointment.");
    closeModal();
}

function sendMsg(event) {
    event.preventDefault();
    alert("Thank you! Your message has been sent successfully.");
    event.target.reset();
}

let watches = [
    { name: "Omega",          price: 850000,   movement: "Automatic", water: 30,  warranty: 1, rating: 8.5, img: "Images/Vintage/Image-P-05.png" },
    { name: "Longines",       price: 650000,   movement: "Manual",    water: 30,  warranty: 1, rating: 8.0, img: "Images/Vintage/Image-P-01.png" },
    { name: "Tissot",         price: 420000,   movement: "Automatic", water: 30,  warranty: 1, rating: 7.0, img: "Images/Vintage/Image-P-06.png" },
    { name: "Seiko",          price: 185000,   movement: "Automatic", water: 30,  warranty: 1, rating: 6.5, img: "Images/Vintage/Image-P-03.png" },

    { name: "Rolex",          price: 5000000,  movement: "Automatic", water: 100, warranty: 5, rating: 9.5, img: "Images/Luxury/Image_P01.png" },
    { name: "Patek Philippe", price: 12500000, movement: "Automatic", water: 30,  warranty: 5, rating: 10,  img: "Images/Luxury/Image_P02.png" },
    { name: "Cartier",        price: 2400000,  movement: "Automatic", water: 30,  warranty: 3, rating: 8.5, img: "Images/Luxury/Image_P06.png" },
    { name: "TAG Heuer",      price: 1450000,  movement: "Automatic", water: 100, warranty: 2, rating: 8.0, img: "Images/Luxury/Image_P04.png" },

    { name: "Apple Watch",    price: 225000,   movement: "Smart OS",  water: 50,  warranty: 1, rating: 9.0, img: "Images/Smart/Image_p_01.jfif" },
    { name: "Samsung",        price: 115000,   movement: "Smart OS",  water: 50,  warranty: 1, rating: 8.0, img: "Images/Smart/Image_p_03.jfif" },
    { name: "Garmin",         price: 185000,   movement: "Smart OS",  water: 100, warranty: 1, rating: 8.5, img: "Images/Smart/Image_p_06.jfif" },
    { name: "Fossil",         price: 68000,    movement: "Smart OS",  water: 30,  warranty: 2, rating: 6.5, img: "Images/Smart/Image_p_04.jfif" }
];

var options = '<option value="">-- Select Watch --</option>';
for (var i = 0; i < watches.length; i++) {
    options += '<option value="' + i + '">' + watches[i].name + '</option>';
}
var w1sel = document.getElementById("watch1");
var w2sel = document.getElementById("watch2");
if (w1sel) {
    w1sel.innerHTML = options;
}
if (w2sel) {
    w2sel.innerHTML = options;
}


function compareWatches() {
    var sel1 = document.getElementById("watch1");
    var sel2 = document.getElementById("watch2");
    var result = document.getElementById("result");
    if (!sel1 || !sel2 || !result) return;
    let a = sel1.value;
    let b = sel2.value;

    if (a === "" || b === "") {
        result.innerHTML = '<div class="alert alert-danger text-center">Please select both watches.</div>';
        return;
    }
    if (a === b) {
        result.innerHTML = '<div class="alert alert-danger text-center">Please select two different watches.</div>';
        return;
    }

    let w1 = watches[a];
    let w2 = watches[b];

    let winner = "";
    if (w1.rating > w2.rating) {
        winner = w1.name + " is the better watch (rating " + w1.rating + " vs " + w2.rating + ")";
    } else if (w2.rating > w1.rating) {
        winner = w2.name + " is the better watch (rating " + w2.rating + " vs " + w1.rating + ")";
    } else {
        winner = "Both watches are equally good";
    }

    result.innerHTML =
        '<div class="row text-center mb-4">' +
            '<div class="col-6"><img src="' + w1.img + '" class="img-fluid" style="max-height:200px" alt="' + w1.name + '"></div>' +
            '<div class="col-6"><img src="' + w2.img + '" class="img-fluid" style="max-height:200px" alt="' + w2.name + '"></div>' +
        '</div>' +

        '<table class="table table-dark table-bordered text-center">' +
            '<tr><th>Feature</th><th>' + w1.name + '</th><th>' + w2.name + '</th></tr>' +
            '<tr><td>Price</td><td>Rs. ' + w1.price.toLocaleString() + '</td><td>Rs. ' + w2.price.toLocaleString() + '</td></tr>' +
            '<tr><td>Movement</td><td>' + w1.movement + '</td><td>' + w2.movement + '</td></tr>' +
            '<tr><td>Water Resistance</td><td>' + w1.water + ' m</td><td>' + w2.water + ' m</td></tr>' +
            '<tr><td>Warranty</td><td>' + w1.warranty + ' year(s)</td><td>' + w2.warranty + ' year(s)</td></tr>' +
            '<tr><td>Rating</td><td>' + w1.rating + ' / 10</td><td>' + w2.rating + ' / 10</td></tr>' +
        '</table>' +

        '<div class="alert alert-warning text-center fw-bold">' + winner + '</div>';
}