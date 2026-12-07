const DESTINATIONS = [
  {
    id: "jaipur",
    name: "Jaipur & Amber",
    state: "Rajasthan",
    category: "heritage",
    season: "Oct – Mar",
    budgetInr: "₹4,500 – ₹14,000",
    budgetUsd: "$55 – $170 / day",
    image: "assets/dest-jaipur.jpg",
    alt: "Hawa Mahal pink sandstone facade in Jaipur during golden hour",
    summary:
      "The Pink City blends Rajput fortresses, astronomical stone observatories, and vibrant block-print bazaars.",
    tags: ["Hawa Mahal", "Amber Fort", "Johari Bazaar"],
    nearestAccess: "Jaipur International Airport (JAI) & Jaipur Junction Rail",
    dishToTry: "Dal Baati Churma & Ghevar at Laxmi Misthan Bhandar",
    etiquette: "Bargain warmly in bazaars and carry sun protection for fort climbs.",
    miniPlan: [
      "Day 1: Sunrise at Hawa Mahal, City Palace courtyard & Jantar Mantar.",
      "Day 2: Morning ascent to Amber Fort, Panna Meena stepwell & Jal Mahal.",
      "Day 3: Anokhi Museum of Hand Printing, Albert Hall & Nahargarh sunset."
    ]
  },
  {
    id: "kerala",
    name: "Alleppey & Munnar",
    state: "Kerala",
    category: "coast",
    season: "Sep – Mar",
    budgetInr: "₹4,000 – ₹12,500",
    budgetUsd: "$48 – $150 / day",
    image: "assets/dest-kerala.jpg",
    alt: "Traditional wooden kettuvallam houseboat gliding through palm-lined Kerala backwaters",
    summary:
      "Drift along emerald canals in a woven-coir kettuvallam before climbing into misty cardamom and tea estates.",
    tags: ["Backwaters", "Houseboats", "Tea Hills"],
    nearestAccess: "Cochin International Airport (COK) & Ernakulam Rail",
    dishToTry: "Karimeen Pollichathu (pearl-spot fish in banana leaf) & Appam",
    etiquette: "Support eco-certified houseboats that avoid single-use plastics in canals.",
    miniPlan: [
      "Day 1: Fort Kochi Chinese fishing nets, spice warehouses & Kathakali evening.",
      "Day 2: Board an Alleppey kettuvallam cruise through Vembanad Lake villages.",
      "Day 3: Drive into Munnar's Eravikulam tea ridges and spice plantations."
    ]
  },
  {
    id: "ladakh",
    name: "Leh & Pangong Tso",
    state: "Ladakh",
    category: "himalayas",
    season: "May – Sep",
    budgetInr: "₹5,000 – ₹13,000",
    budgetUsd: "$60 – $155 / day",
    image: "assets/dest-ladakh.jpg",
    alt: "Turquoise Pangong Lake framed by Himalayan peaks and prayer flags in Ladakh",
    summary:
      "High-altitude desert plateaus, whitewashed Tibetan monasteries, and mineral-blue lakes at 4,200 meters.",
    tags: ["Pangong Lake", "Nubra Valley", "Monasteries"],
    nearestAccess: "Kushok Bakula Rimpochee Airport, Leh (IXL)",
    dishToTry: "Hand-pulled Thukpa, Skyu stew & salted Tibetan butter tea",
    etiquette: "Rest 48 hours in Leh to acclimatize and carry your Inner Line Permit.",
    miniPlan: [
      "Day 1: Slow acclimatization in Leh Market, Shanti Stupa & Leh Palace.",
      "Day 2: Thiksey Monastery morning chants & Magnetic Hill river confluence.",
      "Day 3: Cross Khardung La into Nubra Valley dunes or Pangong Tso."
    ]
  },
  {
    id: "varanasi",
    name: "Varanasi Ghats",
    state: "Uttar Pradesh",
    category: "spiritual",
    season: "Oct – Mar",
    budgetInr: "₹2,800 – ₹9,500",
    budgetUsd: "$34 – $115 / day",
    image: "assets/dest-varanasi.jpg",
    alt: "Evening Ganga Aarti lamps illuminating the stone ghats of Varanasi",
    summary:
      "One of the world's oldest continuously inhabited cities, where dawn boat rides meet brass-lamp evening aartis.",
    tags: ["Dashashwamedh", "Dawn Boat", "Silk Weaving"],
    nearestAccess: "Lal Bahadur Shastri Airport (VNS) & Varanasi Cantt Rail",
    dishToTry: "Kachori Sabzi breakfast, Malaiyyo winter foam & Banarasi Paan",
    etiquette: "Ask before photographing pilgrims along the ghats; refrain from photos at cremation ghats.",
    miniPlan: [
      "Day 1: Twilight Ganga Aarti from a wooden rowboat off Dashashwamedh Ghat.",
      "Day 2: Sunrise river walk, labyrinthine old-city lanes & weaver quarters.",
      "Day 3: Afternoon excursion to Sarnath, where Buddha gave his first sermon."
    ]
  },
  {
    id: "hampi",
    name: "Hampi & Vijayanagara",
    state: "Karnataka",
    category: "coast",
    season: "Oct – Feb",
    budgetInr: "₹3,000 – ₹8,500",
    budgetUsd: "$36 – $105 / day",
    image: "assets/dest-hampi.jpg",
    alt: "Ancient carved stone temple ruins of Hampi among giant granite boulders at sunset",
    summary:
      "Surreal boulder-strewn valleys cradling the 14th-century granite temples and royal enclosures of Vijayanagara.",
    tags: ["UNESCO Ruins", "Stone Chariot", "Bouldering"],
    nearestAccess: "Hubballi Airport (HBX) or Hospet Junction Rail (HPT)",
    dishToTry: "Jolada Rotti rural thali & crispy Masala Dosa by the Tungabhadra",
    etiquette: "Rent a bicycle or e-scooter early morning; carry 2L water across open ruins.",
    miniPlan: [
      "Day 1: Virupaksha Temple, Hemakuta Hill boulders & sunset over Hampi Bazaar.",
      "Day 2: Vittala Temple musical pillars, iconic Stone Chariot & Royal Enclosure.",
      "Day 3: Coracle boat crossing on Tungabhadra River & Matanga Hill sunrise."
    ]
  },
  {
    id: "agra",
    name: "Agra & Fatehpur Sikri",
    state: "Uttar Pradesh",
    category: "heritage",
    season: "Oct – Mar",
    budgetInr: "₹3,800 – ₹13,000",
    budgetUsd: "$45 – $155 / day",
    image: "assets/hero-taj-sunrise.jpg",
    alt: "Taj Mahal white marble mausoleum glowing in soft sunrise mist across the Yamuna River",
    summary:
      "Mughal artistry cast in inlaid Makrana marble and red sandstone, anchored by the Taj Mahal at dawn.",
    tags: ["Taj Mahal", "Agra Fort", "Mehtab Bagh"],
    nearestAccess: "Agra Cantt Rail (AGC — 100 mins from Delhi via Gatimaan Express)",
    dishToTry: "Agra Petha, Bedai & Jalebi morning street breakfast",
    etiquette: "The Taj Mahal is closed every Friday; book sunrise e-tickets online in advance.",
    miniPlan: [
      "Day 1: 6:00 AM East Gate entry to Taj Mahal, followed by Agra Fort pavilions.",
      "Day 2: Marble inlay workshops, Itmad-ud-Daulah & sunset at Mehtab Bagh.",
      "Day 3: Half-day trip to Akbar's sandstone ghost capital at Fatehpur Sikri."
    ]
  }
];

const CIRCUITS = [
  {
    id: "golden-triangle",
    title: "The Classic Golden Triangle",
    duration: "6–7 Days",
    stops: ["Old & New Delhi", "Agra", "Fatehpur Sikri", "Jaipur"],
    description:
      "India's quintessential introduction linking Mughal capitals, Humayun's Tomb, the Taj Mahal at dawn, and Rajasthan's hilltop forts.",
    mode: "Gatimaan Express Rail + Private Chauffeur"
  },
  {
    id: "kerala-malabar",
    title: "Malabar Spice & Backwaters",
    duration: "7–9 Days",
    stops: ["Fort Kochi", "Munnar Hills", "Alleppey Canals", "Varkala Cliffs"],
    description:
      "A sensory southern arc moving from colonial spice ports into cloud-wrapped tea plantations and serene houseboat waterways.",
    mode: "Scenic Road & Wooden Kettuvallam"
  },
  {
    id: "ladakh-himalaya",
    title: "High Passes of Ladakh",
    duration: "7–10 Days",
    stops: ["Leh", "Sham Valley", "Nubra Dunes", "Pangong Tso"],
    description:
      "Cross dramatic Himalayan passes above 5,000 meters between centuries-old gompas, Bactrian camel dunes, and alpine lakes.",
    mode: "Leh Flight + High-Altitude SUV"
  },
  {
    id: "sacred-heritage",
    title: "Sacred River & Temple Trail",
    duration: "5–7 Days",
    stops: ["Varanasi", "Sarnath", "Khajuraho", "Orchha"],
    description:
      "Trace spiritual India from twilight prayers on the Ganges to UNESCO-listed Chandela stone sculptures and riverside cenotaphs.",
    mode: "Vande Bharat Express + Regional Flight"
  }
];

const SEASONS = {
  winter: {
    title: "Winter & Festival Glow (October – March)",
    description:
      "Crisp mornings (10–24°C across North and Central India), clear desert skies in Rajasthan, calm seas in Goa and Kerala, and India's liveliest cultural calendar.",
    bestFor: "Rajasthan forts, Golden Triangle, Varanasi, Hampi, Kerala & Goa",
    festivals: "Diwali (Oct/Nov), Pushkar Camel Fair (Nov), Rann Utsav (Dec–Feb), Holi (Mar)",
    packingTip: "Breathable cotton layers for afternoons plus a light wool jacket for dawn train platforms and desert nights."
  },
  summer: {
    title: "Himalayan Passes & Wildlife (April – June)",
    description:
      "While India's plains turn hot, Himalayan valleys burst into blossom and snow roads open. Dry forest foliage also creates prime tiger-sighting windows in central parks.",
    bestFor: "Ladakh (from late May), Spiti Valley, Himachal, Kashmir & Tiger Reserves",
    festivals: "Baisakhi Harvest (Apr), Hemis Monastery Festival in Ladakh (Jun)",
    packingTip: "High-SPF sunscreen, UV sunglasses, windproof fleece for mountain passes, and insulated refillable bottles."
  },
  monsoon: {
    title: "Monsoon Emerald Magic (July – September)",
    description:
      "The Western Ghats and Meghalaya turn electric green with dramatic waterfalls, fewer crowds, and classic Ayurvedic wellness retreats in Kerala.",
    bestFor: "Ladakh (rain-shadow dry!), Valley of Flowers, Udaipur lakes, Coorg & Kerala Ayurveda",
    festivals: "Teej in Jaipur (Aug), Onam Snake Boat Races in Kerala (Aug/Sep), Ganesh Chaturthi (Sep)",
    packingTip: "Quick-dry sandals, compact rain shell, waterproof phone pouch, and flexible transit buffers."
  }
};

const CIRCUIT_TEMPLATES = {
  "golden-triangle": {
    name: "Golden Triangle (Delhi, Agra & Jaipur)",
    bestWindow: "Oct – Mar",
    transport: "Vande Bharat / Gatimaan Rail + Road",
    days: [
      { title: "Arrive Delhi & Old City Lanes", detail: "Explore Jama Masjid, Chandni Chowk rickshaw heritage walk, and Humayun's Tomb at golden hour." },
      { title: "New Delhi & Express to Agra", detail: "Morning walk through Lodhi Gardens and Qutub Minar, then board the afternoon fast train to Agra." },
      { title: "Taj Mahal Sunrise & Agra Fort", detail: "Enter the Taj Mahal East Gate at 6:00 AM, tour Agra Fort's marble pavilions, and watch sunset from Mehtab Bagh." },
      { title: "Fatehpur Sikri to Jaipur", detail: "Drive west via Emperor Akbar's red sandstone capital and Chand Baori stepwell into the Pink City." },
      { title: "Amber Fort & Old Jaipur", detail: "Morning visit to hilltop Amber Fort, Jal Mahal lake overlook, and late-afternoon stroll around Hawa Mahal." },
      { title: "Royal Observatories & Bazaars", detail: "City Palace, Jantar Mantar sundials, block-printing studio visit, and rooftop Rajasthani thali dinner." },
      { title: "Nahargarh Ridge & Departure", detail: "Sunrise panorama from Nahargarh Fort before returning to Delhi or flying onward." }
    ]
  },
  "kerala-malabar": {
    name: "Kerala Backwaters & Spice Hills",
    bestWindow: "Sep – Mar",
    transport: "Private Car + Houseboat",
    days: [
      { title: "Fort Kochi Heritage Harbour", detail: "Walk past cantilevered Chinese fishing nets, colonial spice warehouses, and attend an evening Kathakali dance performance." },
      { title: "Ascend to Munnar Tea Hills", detail: "Scenic 4-hour drive past waterfalls into rolling emerald tea estates; sunset walk through aromatic cardamom groves." },
      { title: "Eravikulam & Tea Tasting", detail: "Early morning ridge walk in Munnar, tea-processing museum tour, and misty viewpoint picnics." },
      { title: "Thekkady Spice Plantations", detail: "Trace black pepper, cinnamon, and vanilla vines before an afternoon Periyar Lake wildlife boat safari." },
      { title: "Alleppey Kettuvallam Cruise", detail: "Board your private wooden houseboat by noon; glide past paddy fields and coconut-lined village canals." },
      { title: "Kuttanad Dawn & Marari Coast", detail: "Wake to kingfishers on quiet backwaters, disembark mid-morning, and unwind along Marari or Varkala beach." },
      { title: "Coastal Ayurveda & Departure", detail: "Morning Abhyanga wellness massage, fresh Malabar seafood lunch, and transfer to Kochi or Trivandrum airport." }
    ]
  },
  "ladakh-himalaya": {
    name: "Ladakh High-Altitude Adventure",
    bestWindow: "May – Sep",
    transport: "Leh Flight + SUV",
    days: [
      { title: "Fly to Leh & Rest (3,500m)", detail: "Dramatic Himalayan flight arrival; hydrate well, rest completely, and take a gentle evening stroll through Leh Main Bazaar." },
      { title: "Acclimatization & Monasteries", detail: "Visit Thiksey Monastery, Shey Palace, and Shanti Stupa for sweeping views over the Indus Valley." },
      { title: "Sham Valley & Magnetic Confluence", detail: "Drive to Sangam where the Zanskar meets the Indus, plus Alchi's 1,000-year-old painted wood temple." },
      { title: "Khardung La to Nubra Valley", detail: "Cross one of the world's highest motorable passes into apricot orchards and Hunder's silver sand dunes." },
      { title: "Diskit Gompa & Turtuk Trail", detail: "Morning prayer overlooking Diskit's giant Maitreya Buddha, followed by river valley exploration." },
      { title: "Shyok Route to Pangong Tso", detail: "Follow the dramatic Shyok River gorge to camp beside the color-shifting turquoise waters of Pangong Lake." },
      { title: "Pangong Sunrise & Leh Return", detail: "Watch first light hit the Tibetan-border peaks, cross Chang La pass, and celebrate with warm thukpa in Leh." }
    ]
  },
  "sacred-heritage": {
    name: "Varanasi, Khajuraho & Central Heritage",
    bestWindow: "Oct – Mar",
    transport: "Vande Bharat Rail + Regional Flight",
    days: [
      { title: "Arrive Varanasi & Evening Aarti", detail: "Settle near the southern ghats and experience the brass-lamp Ganga Aarti ceremony from a wooden boat at dusk." },
      { title: "Dawn Boat & Old City Walks", detail: "Row past morning bathers at sunrise, wander ancient alleyways, and visit Banarasi silk loom workshops." },
      { title: "Sarnath Buddhist Sanctuary", detail: "Half-day excursion to Dhamek Stupa and the Sarnath Museum before sunset chai overlooking Assi Ghat." },
      { title: "Flight to Khajuraho Temples", detail: "Fly west to Madhya Pradesh; explore the UNESCO Western Group of intricately carved Chandela temples." },
      { title: "Eastern Temples & Rural Trail", detail: "Cycle through Khajuraho's tranquil Jain temple complex and sandstone village lanes." },
      { title: "Orchha Riverside Palaces", detail: "Drive to the Betwa River town of Orchha to explore Jehangir Mahal and royal chhatris at sunset." },
      { title: "Jhansi Rail Connection", detail: "Morning riverside walk in Orchha, then catch the high-speed Shatabdi Express back to Delhi or Agra." }
    ]
  },
  "deccan-hampi": {
    name: "Hampi Ruins & Goa Coastline",
    bestWindow: "Oct – Feb",
    transport: "Overnight Express / Road",
    days: [
      { title: "Arrive Hampi & Hemakuta Sunset", detail: "Settle beside the Tungabhadra River, explore Virupaksha Temple, and climb Hemakuta boulders for golden sunset." },
      { title: "Vittala Stone Chariot", detail: "Morning cycle to Vittala Temple's musical stone pillars and along the ancient riverside bazaar ruins." },
      { title: "Royal Enclosure & Coracle Ride", detail: "Visit Lotus Mahal, Elephant Stables, Queen's Bath, and cross the river by round wicker coracle boat." },
      { title: "Matanga Dawn to South Goa", detail: "Climb Matanga Hill at dawn, then travel west through the Western Ghats down to Palolem or Benaulim." },
      { title: "Old Goa & Fontainhas", detail: "Tour Basilica of Bom Jesus, pastel Portuguese-era alleys in Panjim, and riverside Konkani seafood." },
      { title: "Spice Farm & Coastal Caves", detail: "Morning visit to a fragrant Ponda spice estate followed by lazy sunset hours along Agonda Beach." },
      { title: "Coastal Farewell", detail: "Sunrise swim, local cashew feni & baked bebinca tastings, and departure from Goa airport." }
    ]
  }
};

const TIERS = {
  backpacker: { label: "Explorer", inrPerDay: 2800, usdPerDay: 34, note: "Social hostels, 3AC/Sleeper rail & street food" },
  boutique: { label: "Boutique", inrPerDay: 7800, usdPerDay: 94, note: "Heritage havelis, 2AC/Chair Car rail & local guides" },
  luxury: { label: "Maharaja", inrPerDay: 24000, usdPerDay: 290, note: "Palace hotels, private SUV chauffeur & curated dining" }
};

// State
let activeCategory = "all";
let searchQuery = "";
let selectedStyle = "boutique";
let wishlist = JSON.parse(localStorage.getItem("yatra_wishlist") || "[]");

// DOM Refs
const destinationsGrid = document.getElementById("destinationsGrid");
const emptyDestinations = document.getElementById("emptyDestinations");
const circuitsGrid = document.getElementById("circuitsGrid");
const destFilterInput = document.getElementById("destFilterInput");
const heroSearchInput = document.getElementById("heroSearchInput");
const heroSearchBtn = document.getElementById("heroSearchBtn");
const wishlistCount = document.getElementById("wishlistCount");
const wishlistDrawer = document.getElementById("wishlistDrawer");
const wishlistItems = document.getElementById("wishlistItems");
const destModal = document.getElementById("destModal");
const modalBody = document.getElementById("modalBody");
const plannerForm = document.getElementById("plannerForm");
const planCircuit = document.getElementById("planCircuit");
const planDays = document.getElementById("planDays");
const planDaysValue = document.getElementById("planDaysValue");
const planMonth = document.getElementById("planMonth");
const plannerOutput = document.getElementById("plannerOutput");
const seasonPanel = document.getElementById("seasonPanel");

function saveWishlist() {
  localStorage.setItem("yatra_wishlist", JSON.stringify(wishlist));
  wishlistCount.textContent = String(wishlist.length);
  renderWishlistDrawer();
}

function toggleWishlist(destId) {
  if (wishlist.includes(destId)) {
    wishlist = wishlist.filter((id) => id !== destId);
  } else {
    wishlist.push(destId);
  }
  saveWishlist();
  renderDestinations();
}

function renderDestinations() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = DESTINATIONS.filter((item) => {
    const matchCategory = activeCategory === "all" || item.category === activeCategory;
    const searchable = `${item.name} ${item.state} ${item.summary} ${item.tags.join(" ")}`.toLowerCase();
    const matchQuery = !q || searchable.includes(q);
    return matchCategory && matchQuery;
  });

  if (filtered.length === 0) {
    destinationsGrid.innerHTML = "";
    emptyDestinations.hidden = false;
    return;
  }

  emptyDestinations.hidden = true;
  destinationsGrid.innerHTML = filtered
    .map((dest) => {
      const isSaved = wishlist.includes(dest.id);
      return `
        <article class="dest-card">
          <div class="dest-media">
            <img src="${dest.image}" alt="${dest.alt}" loading="lazy" />
            <span class="dest-season-badge">Best: ${dest.season}</span>
            <button
              type="button"
              class="save-icon-btn ${isSaved ? "saved" : ""}"
              data-save-id="${dest.id}"
              aria-label="${isSaved ? "Remove from saved trip" : "Save to trip"}"
              title="${isSaved ? "Saved in your Yatra shortlist" : "Save to shortlist"}"
            >
              ${isSaved ? "&#9829;" : "&#9825;"}
            </button>
          </div>
          <div class="dest-body">
            <div class="dest-meta">
              <span>${dest.state}</span>
              <span>${dest.category}</span>
            </div>
            <h3>${dest.name}</h3>
            <p class="dest-desc">${dest.summary}</p>
            <div class="dest-tags">
              ${dest.tags.map((tag) => `<span>${tag}</span>`).join("")}
            </div>
            <div class="dest-footer">
              <div class="budget-label">
                <small>Avg. Daily Budget</small>
                <strong>${dest.budgetInr}</strong>
              </div>
              <button type="button" class="btn btn-ghost" data-guide-id="${dest.id}">Read Guide</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderCircuits() {
  circuitsGrid.innerHTML = CIRCUITS.map((circuit) => {
    const routeHtml = circuit.stops
      .map((stop, idx) => (idx < circuit.stops.length - 1 ? `<span>${stop}</span><span class="arrow">&rarr;</span>` : `<span>${stop}</span>`))
      .join("");
    return `
      <article class="circuit-card">
        <div class="circuit-top">
          <h3>${circuit.title}</h3>
          <span class="circuit-duration">${circuit.duration}</span>
        </div>
        <div class="circuit-route">${routeHtml}</div>
        <p>${circuit.description}</p>
        <div class="circuit-bottom">
          <span class="circuit-mode"><strong>Transit:</strong> ${circuit.mode}</span>
          <button type="button" class="btn btn-primary" data-load-circuit="${circuit.id}">Load in Planner</button>
        </div>
      </article>
    `;
  }).join("");
}

function openDestModal(destId) {
  const dest = DESTINATIONS.find((d) => d.id === destId);
  if (!dest) return;
  const isSaved = wishlist.includes(dest.id);

  modalBody.innerHTML = `
    <img class="modal-hero-img" src="${dest.image}" alt="${dest.alt}" />
    <div class="modal-pad">
      <p class="eyebrow">${dest.state} &bull; Best Window: ${dest.season}</p>
      <h2 id="modalTitle">${dest.name}</h2>
      <p>${dest.summary}</p>

      <div class="modal-grid">
        <div class="modal-box">
          <small>Nearest Arrival Hub</small>
          <div>${dest.nearestAccess}</div>
        </div>
        <div class="modal-box">
          <small>Typical Daily Spend</small>
          <div><strong>${dest.budgetInr}</strong> (${dest.budgetUsd})</div>
        </div>
        <div class="modal-box">
          <small>Regional Dish to Try</small>
          <div>${dest.dishToTry}</div>
        </div>
        <div class="modal-box">
          <small>Local Etiquette</small>
          <div>${dest.etiquette}</div>
        </div>
      </div>

      <h3>Suggested 3-Day Rhythm</h3>
      <ul>
        ${dest.miniPlan.map((step) => `<li>${step}</li>`).join("")}
      </ul>

      <div style="margin-top: 1.4rem; display: flex; gap: 0.75rem; flex-wrap: wrap;">
        <button type="button" class="btn btn-primary" id="modalSaveBtn" data-id="${dest.id}">
          ${isSaved ? "Remove from Shortlist" : "Add to Saved Yatra"}
        </button>
        <a href="#planner" class="btn btn-ghost" id="modalPlanLink">Build Full Itinerary</a>
      </div>
    </div>
  `;

  destModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeDestModal() {
  destModal.hidden = true;
  document.body.style.overflow = "";
}

function renderWishlistDrawer() {
  if (wishlist.length === 0) {
    wishlistItems.innerHTML = `<p class="empty-state">No stops saved yet. Tap the heart icon on any Indian destination card to build your shortlist.</p>`;
    return;
  }
  wishlistItems.innerHTML = wishlist
    .map((id) => DESTINATIONS.find((d) => d.id === id))
    .filter(Boolean)
    .map(
      (dest) => `
      <div class="saved-item">
        <img src="${dest.image}" alt="${dest.alt}" />
        <div>
          <h4>${dest.name}</h4>
          <small>${dest.state} &bull; ${dest.season}</small>
        </div>
        <button type="button" class="btn btn-ghost" data-remove-wishlist="${dest.id}" aria-label="Remove ${dest.name}">&times;</button>
      </div>
    `
    )
    .join("");
}

function generateItinerary() {
  const circuitKey = planCircuit.value;
  const totalDays = Number(planDays.value);
  const month = planMonth.value;
  const pace = document.querySelector('input[name="pace"]:checked')?.value || "balanced";
  const template = CIRCUIT_TEMPLATES[circuitKey];
  const tier = TIERS[selectedStyle];

  const paceMultiplier = pace === "relaxed" ? 0.92 : pace === "immersive" ? 1.12 : 1;
  const estInr = Math.round(totalDays * tier.inrPerDay * paceMultiplier);
  const estUsd = Math.round(totalDays * tier.usdPerDay * paceMultiplier);

  // Build requested number of days gracefully (4 to 12 days)
  const dayPlan = [];
  for (let i = 0; i < totalDays; i++) {
    if (i < template.days.length) {
      dayPlan.push(template.days[i]);
    } else {
      const extraIndex = i - template.days.length;
      const bonusIdeas = [
        { title: "Slow Heritage & Craft Walk", detail: "Reserve an unhurried morning for artisan workshops, local street food tastings, and cafe reading." },
        { title: "Countryside / Reserve Excursion", detail: "Add a nearby village cycling trail, stepwell detour, or dawn birdwatching sanctuary." },
        { title: "Culinary Class & Rooftop Sunset", detail: "Join a home-style regional spice cooking session before an evening cultural performance." },
        { title: "Wellness & Scenic Buffer Day", detail: "Enjoy an Ayurvedic massage, train buffer, or sunlit courtyard rest before your next sector." },
        { title: "Local Market & Departure Prep", detail: "Pick up ethically sourced textiles, tea, or spices and savor one final regional thali." }
      ];
      dayPlan.push(bonusIdeas[extraIndex % bonusIdeas.length]);
    }
  }

  let seasonNote = `Great alignment for ${month}.`;
  if (circuitKey === "ladakh-himalaya" && (month === "Nov" || month === "Jan" || month === "Mar")) {
    seasonNote = `Note: High mountain passes in Ladakh are snowbound in ${month}. Consider May–Sep or swap to Rajasthan/Kerala for ${month}.`;
  } else if (circuitKey !== "ladakh-himalaya" && month === "Jul") {
    seasonNote = `Monsoon season in ${month}: expect lush emerald scenery, afternoon showers, and lower hotel rates.`;
  }

  plannerOutput.innerHTML = `
    <div class="plan-header">
      <div>
        <p class="eyebrow">Custom ${totalDays}-Day Route &bull; ${tier.label} Tier</p>
        <h3>${template.name}</h3>
        <p style="margin: 0.35rem 0 0; color: var(--ink-muted); font-size: 0.9rem;">${seasonNote}</p>
      </div>
      <div class="plan-cost-box">
        <small>Estimated Total (Per Person)</small>
        <strong>₹${estInr.toLocaleString("en-IN")} / $${estUsd.toLocaleString("en-US")}</strong>
      </div>
    </div>

    <div class="plan-highlights">
      <div class="plan-metric">
        <small>Primary Transit</small>
        <strong>${template.transport}</strong>
      </div>
      <div class="plan-metric">
        <small>Comfort Profile</small>
        <strong>${tier.note}</strong>
      </div>
      <div class="plan-metric">
        <small>Peak Season</small>
        <strong>${template.bestWindow} &bull; Pace: ${pace}</strong>
      </div>
    </div>

    <div class="timeline">
      ${dayPlan
        .map(
          (d, idx) => `
        <div class="timeline-day">
          <div class="day-num">Day ${idx + 1}</div>
          <div>
            <h4>${d.title}</h4>
            <p>${d.detail}</p>
          </div>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

function renderSeason(seasonKey) {
  const s = SEASONS[seasonKey];
  seasonPanel.innerHTML = `
    <div>
      <h3>${s.title}</h3>
      <p>${s.description}</p>
    </div>
    <div class="season-meta-list">
      <div class="season-meta-item">
        <small>Ideal Regions</small>
        <div>${s.bestFor}</div>
      </div>
      <div class="season-meta-item">
        <small>Signature Festivals</small>
        <div>${s.festivals}</div>
      </div>
      <div class="season-meta-item">
        <small>Smart Packing Tip</small>
        <div>${s.packingTip}</div>
      </div>
    </div>
  `;
}

// Event Listeners
document.querySelectorAll(".pill[data-category]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".pill[data-category]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderDestinations();
  });
});

destFilterInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderDestinations();
});

function runHeroSearch() {
  searchQuery = heroSearchInput.value;
  destFilterInput.value = searchQuery;
  activeCategory = "all";
  document.querySelectorAll(".pill[data-category]").forEach((b) => {
    b.classList.toggle("active", b.dataset.category === "all");
  });
  renderDestinations();
  document.getElementById("destinations").scrollIntoView({ behavior: "smooth" });
}

heroSearchBtn.addEventListener("click", runHeroSearch);
heroSearchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    runHeroSearch();
  }
});

destinationsGrid.addEventListener("click", (e) => {
  const saveBtn = e.target.closest("[data-save-id]");
  if (saveBtn) {
    toggleWishlist(saveBtn.dataset.saveId);
    return;
  }
  const guideBtn = e.target.closest("[data-guide-id]");
  if (guideBtn) {
    openDestModal(guideBtn.dataset.guideId);
  }
});

circuitsGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-load-circuit]");
  if (!btn) return;
  planCircuit.value = btn.dataset.loadCircuit;
  generateItinerary();
  document.getElementById("planner").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("closeModalBtn").addEventListener("click", closeDestModal);
destModal.addEventListener("click", (e) => {
  if (e.target === destModal) closeDestModal();
});
modalBody.addEventListener("click", (e) => {
  const saveBtn = e.target.closest("#modalSaveBtn");
  if (saveBtn) {
    toggleWishlist(saveBtn.dataset.id);
    openDestModal(saveBtn.dataset.id);
  }
  if (e.target.closest("#modalPlanLink")) {
    closeDestModal();
  }
});

document.getElementById("openWishlistBtn").addEventListener("click", () => {
  renderWishlistDrawer();
  wishlistDrawer.hidden = false;
});
document.getElementById("closeWishlistBtn").addEventListener("click", () => {
  wishlistDrawer.hidden = true;
});
wishlistDrawer.addEventListener("click", (e) => {
  if (e.target === wishlistDrawer) wishlistDrawer.hidden = true;
});
wishlistItems.addEventListener("click", (e) => {
  const rm = e.target.closest("[data-remove-wishlist]");
  if (rm) toggleWishlist(rm.dataset.removeWishlist);
});
document.getElementById("clearWishlistBtn").addEventListener("click", () => {
  wishlist = [];
  saveWishlist();
  renderDestinations();
});
document.getElementById("jumpToPlannerBtn").addEventListener("click", () => {
  wishlistDrawer.hidden = true;
});

planDays.addEventListener("input", () => {
  planDaysValue.textContent = `${planDays.value} Days`;
  generateItinerary();
});
planCircuit.addEventListener("change", generateItinerary);
planMonth.addEventListener("change", generateItinerary);
document.querySelectorAll('input[name="pace"]').forEach((r) => {
  r.addEventListener("change", generateItinerary);
});
document.getElementById("styleSelector").addEventListener("click", (e) => {
  const chip = e.target.closest(".style-chip");
  if (!chip) return;
  document.querySelectorAll(".style-chip").forEach((c) => c.classList.remove("active"));
  chip.classList.add("active");
  selectedStyle = chip.dataset.style;
  generateItinerary();
});
plannerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  generateItinerary();
});
document.getElementById("printPlanBtn").addEventListener("click", () => window.print());

document.querySelectorAll(".season-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".season-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    renderSeason(tab.dataset.season);
  });
});

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");
mobileMenuBtn.addEventListener("click", () => {
  const isOpen = !mobileNav.hidden;
  mobileNav.hidden = isOpen;
  mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
});
mobileNav.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    mobileNav.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!destModal.hidden) closeDestModal();
    if (!wishlistDrawer.hidden) wishlistDrawer.hidden = true;
  }
});

// Initialize
saveWishlist();
renderDestinations();
renderCircuits();
generateItinerary();
renderSeason("winter");
