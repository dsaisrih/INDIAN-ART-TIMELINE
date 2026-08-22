/* =========================================================
   INDIAN ART TIMELINE — DATA + BEHAVIOUR
   ========================================================= */

/* ---------- helper: Wikimedia Commons file path ---------- */
function wm(filename){
  return "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(filename);
}

/* ---------- PERIODS ---------- */
const periods = [
  {
    key: "prehistoric", name: "Prehistoric India", dateRange: "c. 10,000 BCE – 1500 BCE",
    overview: "Long before cities and writing, communities across the Indian subcontinent painted directly onto rock shelters — scenes of hunting, dancing and daily life rendered in mineral pigments. These are among the earliest surviving visual records of human life in the region.",
    geography: "Rock shelters across central India, most famously the Bhimbetka complex in present-day Madhya Pradesh.",
    characteristics: "Bold outline figures, hunting and communal scenes, layered paintings added over centuries.",
    artForms: ["Rock Art"], materials: ["Natural pigments"], region: "Central India"
  },
  {
    key: "indus", name: "Indus Valley Civilization", dateRange: "c. 2500 BCE – 1900 BCE",
    overview: "One of the world's earliest urban civilizations produced remarkably refined small-scale art: cast bronze figures, carved steatite seals and terracotta figurines, reflecting organized craft production in cities such as Mohenjo-daro and Harappa.",
    geography: "Sites across the Indus and Ghaggar-Hakra river basins, in present-day Pakistan and northwest India.",
    characteristics: "Naturalistic small bronzes, geometric and animal-motif seals, standardized craftsmanship.",
    artForms: ["Sculpture","Decorative Art"], materials: ["Bronze","Stone","Terracotta"], region: "Indus Valley"
  },
  {
    key: "mauryan", name: "Mauryan Period", dateRange: "c. 322 BCE – 185 BCE",
    overview: "Under the Mauryan Empire, particularly Emperor Ashoka, monumental stone art emerged for the first time at this scale in India — polished sandstone pillars and capitals erected across the empire, often carrying edicts promoting Buddhist ethics.",
    geography: "Pillars and edicts distributed across the Mauryan Empire, spanning much of the Indian subcontinent.",
    characteristics: "Mirror-polished sandstone, monumental animal capitals, state-sponsored public art.",
    artForms: ["Sculpture","Architecture"], materials: ["Stone"], region: "Northern India"
  },
  {
    key: "gupta", name: "Gupta Period", dateRange: "c. 320 CE – 550 CE",
    overview: "Often described as a classical age of Indian art, the Gupta period refined sculptural form — particularly Buddha and Hindu deity images — toward serene, balanced proportions that influenced art across South and Southeast Asia for centuries.",
    geography: "Centred in northern India, with key sites including Sarnath and Mathura.",
    characteristics: "Idealized serene figures, refined drapery, spiritual stillness in sculpture.",
    artForms: ["Sculpture"], materials: ["Stone"], region: "Northern India"
  },
  {
    key: "medieval", name: "Medieval Indian Art", dateRange: "c. 600 CE – 1200 CE",
    overview: "This broad period saw the flourishing of monumental rock-cut architecture and elaborate cave complexes, combining painting, relief sculpture and architecture into unified sacred spaces used by multiple traditions.",
    geography: "Deccan and western India, notably the Ajanta and Ellora cave complexes in present-day Maharashtra.",
    characteristics: "Rock-cut halls and shrines, narrative wall painting, large-scale relief carving.",
    artForms: ["Painting","Sculpture","Architecture"], materials: ["Natural pigments","Stone"], region: "Deccan / Western India"
  },
  {
    key: "chola", name: "Chola / South Indian Art", dateRange: "c. 850 CE – 1300 CE",
    overview: "The Chola dynasty in South India became renowned for bronze casting using the lost-wax technique, producing sculptures of extraordinary technical and expressive refinement, alongside monumental temple architecture.",
    geography: "Tamil Nadu and surrounding regions of South India.",
    characteristics: "Lost-wax bronze casting, dynamic devotional imagery, temple-centred patronage.",
    artForms: ["Metalwork","Sculpture"], materials: ["Bronze"], region: "South India"
  },
  {
    key: "mughal", name: "Mughal Art", dateRange: "c. 1526 CE – 1857 CE",
    overview: "The Mughal courts brought together Persian, Central Asian and Indian artistic traditions, producing highly detailed manuscript painting, portraiture and architecture that blended naturalistic observation with rich decorative detail.",
    geography: "Mughal imperial centres including Delhi, Agra and Lahore.",
    characteristics: "Fine detailed miniature painting, illustrated manuscripts, court portraiture.",
    artForms: ["Manuscript Art","Painting"], materials: ["Paper"], region: "Northern India"
  },
  {
    key: "rajput", name: "Rajput & Pahari Painting", dateRange: "c. 1500 CE – 1900 CE",
    overview: "Across Rajasthan and the Himalayan foothills, regional courts developed distinct miniature painting styles, often depicting devotional themes such as Krishna and Radha, court life and literary romances, in vivid colour palettes.",
    geography: "Rajasthani courts and the Pahari hill states of the western Himalayas.",
    characteristics: "Vivid flat colour, lyrical devotional and romantic themes, regional stylistic variety.",
    artForms: ["Painting","Manuscript Art"], materials: ["Paper"], region: "Rajasthan / Himalayan Foothills"
  },
  {
    key: "colonial", name: "Colonial / Company Art", dateRange: "c. 1750 CE – 1900 CE",
    overview: "As European trading companies and colonial administrations expanded influence, Indian artists adapted traditional miniature techniques to new patrons' tastes — documenting flora, fauna, occupations and daily life in a hybrid style now known as Company painting.",
    geography: "Colonial centres including Calcutta, Delhi, Patna and Madras.",
    characteristics: "Hybrid Indian-European style, documentary subjects, watercolour on paper.",
    artForms: ["Painting"], materials: ["Paper"], region: "Colonial India"
  },
  {
    key: "modern", name: "Modern Indian Art", dateRange: "c. 1900 CE – Present",
    overview: "The late 19th and 20th centuries saw Indian artists engaging with academic realism, folk traditions and international modernism alike — from Raja Ravi Varma's oil paintings to the folk-inspired work of Jamini Roy and the modernist explorations of Amrita Sher-Gil.",
    geography: "Across India, with major centres including Bombay, Calcutta and Santiniketan.",
    characteristics: "Academic realism, folk-modernist synthesis, early Indian modernism.",
    artForms: ["Painting"], materials: ["Mixed media"], region: "Pan-India"
  }
];

/* ---------- ARTIFACTS ---------- */
const artifacts = [
  {
    id:"bhimbetka", name:"Bhimbetka Rock Paintings", period:"prehistoric", date:"c. 10,000 – 1500 BCE (painted over many centuries)",
    region:"Central India", artForm:"Rock Art", material:"Natural pigments",
    image: "images/bhimbetka.jpg",
    summary:"Layered rock-shelter paintings depicting hunting scenes, dancing figures and animals, built up over an extremely long span of time.",
    historicalContext:"The Bhimbetka rock shelters, in present-day Madhya Pradesh, contain paintings that were added to across many generations, from the deepest prehistoric layers into more recent centuries. They are commonly dated across a very wide range because of this continuous reuse.",
    artisticFeatures:"Figures are rendered as bold outlines and silhouettes using red and white mineral pigments, with scenes of hunting, communal dance and animals such as bison and deer.",
    culturalSignificance:"The site is recognised as a UNESCO World Heritage Site and is considered one of the most important records of early human artistic activity in South Asia.",
    interestingFact:"Because paintings were added over thousands of years, different layers at the same shelter can belong to markedly different periods.",
    source:"Archaeological Survey of India; UNESCO World Heritage Centre"
  },
  {
    id:"dancing-girl", name:"Dancing Girl of Mohenjo-daro", period:"indus", date:"c. 2500 BCE",
    region:"Mohenjo-daro (Indus Valley)", artForm:"Sculpture", material:"Bronze",
    image: "images/dancing_girl.jpg",
    summary:"A small bronze figure of a standing girl, cast using the lost-wax technique, widely regarded as a landmark of early Indian sculpture.",
    historicalContext:"Excavated at Mohenjo-daro in the 1920s, the figure is generally attributed to the mature phase of the Indus Valley Civilization and is one of very few surviving bronze figures from the period.",
    artisticFeatures:"The relaxed, confident pose and naturalistic proportions demonstrate an advanced understanding of the human form for such an early date.",
    culturalSignificance:"It offers rare evidence of representational art, personal adornment (bangles) and possibly dance or ritual practice in Indus Valley society.",
    interestingFact:"The figure's exact function — devotional, decorative or otherwise — remains debated among historians.",
    source:"National Museum, New Delhi; Archaeological Survey of India"
  },
  {
    id:"priest-king", name:"Priest-King Figure", period:"indus", date:"c. 2000–1900 BCE",
    region:"Mohenjo-daro (Indus Valley)", artForm:"Sculpture", material:"Stone",
    image: "images/priest_king.jpg",
    summary:"A small steatite bust of a bearded man in a patterned robe, one of the best-known sculptural finds from Mohenjo-daro.",
    historicalContext:"Discovered at Mohenjo-daro, the figure's modern nickname reflects a scholarly guess about its status rather than a confirmed identity; its actual role in Indus society is not established.",
    artisticFeatures:"Carved with a trefoil-patterned robe, half-closed eyes and a neatly combed beard, in a restrained, formal style.",
    culturalSignificance:"It is often used to illustrate the sophistication of Indus Valley stone-carving and social organisation, though interpretations of its meaning vary.",
    interestingFact:"Despite the name, there is no confirmed evidence that the figure represents either a priest or a king.",
    source:"National Museum, Karachi; Archaeological Survey of India"
  },
  {
    id:"indus-seals", name:"Indus Valley Seals", period:"indus", date:"c. 2600–1900 BCE",
    region:"Indus Valley Civilization sites", artForm:"Decorative Art", material:"Stone",
    image: "images/indus_seals.jpg",
    summary:"Small carved steatite seals bearing animal motifs and an undeciphered script, used across Indus Valley cities.",
    historicalContext:"Thousands of seals have been found at sites such as Mohenjo-daro, Harappa and Dholavira, generally dated to the mature Harappan phase.",
    artisticFeatures:"Finely incised animals — including the enigmatic 'unicorn' bull — paired with rows of undeciphered script symbols.",
    culturalSignificance:"The seals are thought to relate to trade and administration, and remain central to ongoing research into Indus Valley writing.",
    interestingFact:"The Indus script shown on these seals has not yet been definitively deciphered by scholars.",
    source:"Archaeological Survey of India; British Museum"
  },
  {
    id:"lion-capital", name:"Lion Capital of Ashoka", period:"mauryan", date:"c. 250 BCE",
    region:"Sarnath", artForm:"Sculpture", material:"Stone",
    image: "images/lion_capital.jpg",
    summary:"A mirror-polished sandstone capital of four addorsed lions, originally crowning an Ashokan pillar at Sarnath.",
    historicalContext:"Commissioned by Emperor Ashoka, generally dated to around the third century BCE, to mark the site associated with the Buddha's first sermon.",
    artisticFeatures:"Four lions stand back-to-back above a frieze of animals and wheels, resting on an inverted lotus, all achieved with a distinctive high polish.",
    culturalSignificance:"The capital was adopted as independent India's national emblem, and the wheel below it inspired the wheel on the national flag.",
    interestingFact:"The capital originally supported a large stone wheel (Dharmachakra), fragments of which were also recovered at the site.",
    source:"Sarnath Museum; Archaeological Survey of India"
  },
  {
    id:"ashokan-pillar", name:"Ashokan Pillar Tradition", period:"mauryan", date:"c. 250 BCE",
    region:"Across the Mauryan Empire", artForm:"Architecture", material:"Stone",
    image: "images/ashokan_pillar.jpg",
    summary:"A tradition of tall, polished monolithic sandstone pillars erected across the Mauryan Empire, inscribed with edicts.",
    historicalContext:"Commonly dated to Ashoka's reign, these pillars were placed at significant sites to communicate ethical and administrative edicts to the public.",
    artisticFeatures:"Single-stone shafts with a distinctive mirror-like polish, topped by carved animal capitals.",
    culturalSignificance:"They represent some of the earliest surviving monumental stone architecture in India and a rare direct 'voice' of an ancient ruler.",
    interestingFact:"The technique used to achieve the pillars' glass-like polish is still studied and debated by researchers.",
    source:"Archaeological Survey of India"
  },
  {
    id:"sarnath-buddha", name:"Sarnath Buddha", period:"gupta", date:"c. 5th century CE",
    region:"Sarnath", artForm:"Sculpture", material:"Stone",
    image: "images/sarnath_buddha.jpg",
    summary:"A refined Gupta-period sculpture of the Buddha in the teaching gesture, regarded as a high point of classical Indian sculpture.",
    historicalContext:"Generally dated to the Gupta period and associated with the sculptural workshops of Sarnath, near the site of the Buddha's first sermon.",
    artisticFeatures:"Serene facial expression, smooth idealized form and finely carved halo, exemplifying the balanced 'Sarnath style'.",
    culturalSignificance:"The Sarnath style's calm, idealized aesthetic influenced Buddhist sculpture well beyond India, including in Southeast Asia.",
    interestingFact:"The teaching gesture depicted (dharmachakra mudra) symbolizes the Buddha's first sermon, delivered near this very site.",
    source:"Sarnath Museum"
  },
  {
    id:"ajanta", name:"Ajanta Cave Paintings", period:"medieval", date:"c. 2nd century BCE – 5th century CE",
    region:"Aurangabad, Maharashtra", artForm:"Painting", material:"Natural pigments",
    image: "images/ajanta.jpg",
    summary:"Elaborate narrative murals covering the walls and ceilings of Buddhist rock-cut caves, depicting Jataka tales and courtly life.",
    historicalContext:"Painted across two main phases spanning several centuries, the caves were carved into a horseshoe-shaped cliff and later rediscovered in the 19th century.",
    artisticFeatures:"Fluid line work, naturalistic figures, rich narrative compositions and skilled use of shading to suggest volume.",
    culturalSignificance:"Ajanta is a UNESCO World Heritage Site and one of the most important surviving bodies of ancient Indian painting.",
    interestingFact:"The caves were abandoned and largely forgotten for centuries before being rediscovered by a British hunting party in 1819.",
    source:"UNESCO World Heritage Centre; Archaeological Survey of India"
  },
  {
    id:"ellora", name:"Ellora Cave Sculptures", period:"medieval", date:"c. 6th – 10th century CE",
    region:"Aurangabad, Maharashtra", artForm:"Sculpture", material:"Stone",
    image: "images/ellora.jpg",
    summary:"A vast complex of rock-cut Buddhist, Hindu and Jain shrines carved directly from basalt cliff rock, including the monolithic Kailasa temple.",
    historicalContext:"Excavated across several centuries by different patrons and traditions, reflecting a period of religious coexistence in the region.",
    artisticFeatures:"Monumental relief carving, entire temples carved from single rock formations, and dynamic narrative sculpture.",
    culturalSignificance:"Ellora is a UNESCO World Heritage Site, notable for showing Buddhist, Hindu and Jain art side by side at one location.",
    interestingFact:"The Kailasa temple at Ellora was carved top-down out of a single rock face rather than built up from a foundation.",
    source:"UNESCO World Heritage Centre; Archaeological Survey of India"
  },
  {
    id:"nataraja", name:"Chola Nataraja Bronze", period:"chola", date:"c. 10th – 12th century CE",
    region:"Tamil Nadu", artForm:"Metalwork", material:"Bronze",
    image: "images/nataraja.jpg",
    summary:"A lost-wax cast bronze depicting Shiva as Nataraja, Lord of the Dance, encircled by a ring of flame.",
    historicalContext:"Chola-period bronzes of this type were generally created for temple processions and worship, with production centred in Tamil Nadu.",
    artisticFeatures:"Dynamic balance, a perfect circle of flame framing the figure, and precise lost-wax casting technique.",
    culturalSignificance:"The Nataraja form is considered one of the most sophisticated achievements of Indian bronze sculpture and remains an enduring symbol of Chola artistic mastery.",
    interestingFact:"Such bronzes were designed to be carried in temple processions, not only displayed as static shrine images.",
    source:"Government Museum, Chennai; Metropolitan Museum of Art"
  },
  {
    id:"mughal-miniature", name:"Mughal Miniature Painting (Akbarnama tradition)", period:"mughal", date:"c. 16th – 17th century CE",
    region:"Mughal court centres", artForm:"Manuscript Art", material:"Paper",
    image: "images/mughal_miniature.jpg",
    summary:"Densely detailed illustrated manuscript pages produced for the Mughal court, combining Persian technique with Indian subject matter.",
    historicalContext:"Manuscripts such as the Akbarnama were produced by court workshops employing many specialist artists working collaboratively on a single page.",
    artisticFeatures:"Fine brushwork, layered compositions, rich mineral pigments and gold detailing, often combining multiple scenes on one page.",
    culturalSignificance:"These manuscripts document Mughal court life and history while representing a high point of South Asian manuscript painting.",
    interestingFact:"A single miniature page could involve several different specialist artists — one for faces, another for landscape, another for borders.",
    source:"Victoria and Albert Museum; British Museum"
  },
  {
    id:"rajput-krishna", name:"Krishna & Radha Miniature Painting", period:"rajput", date:"c. 17th – 19th century CE",
    region:"Rajasthan / Pahari hill states", artForm:"Painting", material:"Paper",
    image: "images/rajput_krishna.jpg",
    summary:"Vividly coloured miniature paintings depicting the devotional romance of Krishna and Radha, produced across Rajput and Pahari courts.",
    historicalContext:"Regional courts commonly commissioned these works, often illustrating poetic texts such as the Gita Govinda across the 17th–19th centuries.",
    artisticFeatures:"Flat vivid colour fields, lyrical figure poses, decorative borders and stylised landscape settings.",
    culturalSignificance:"These paintings reflect the deep devotional (bhakti) movement in Indian culture and its expression through visual art.",
    interestingFact:"Different Pahari courts, such as Kangra and Basohli, developed recognisably distinct colour palettes and styles for these same devotional themes.",
    source:"National Museum, New Delhi; Google Arts & Culture"
  },
  {
    id:"rajput-pahari", name:"Rajput & Pahari Painting Tradition", period:"rajput", date:"c. 1500 – 1900 CE",
    region:"Rajasthan / Himalayan foothills", artForm:"Painting", material:"Paper",
    image: "images/rajput_pahari.jpg",
    summary:"A broad regional painting tradition spanning multiple courts, encompassing devotional, courtly and literary subjects.",
    historicalContext:"Distinct schools developed at courts such as Mewar, Kishangarh, Kangra and Basohli over several centuries, each with its own stylistic identity.",
    artisticFeatures:"Regional variety in colour, composition and figure style, unified by a shared miniature painting technique.",
    culturalSignificance:"The tradition captures the artistic diversity of pre-colonial regional courts across northwestern and Himalayan India.",
    interestingFact:"Some schools, like Kishangarh, became known for a highly distinctive elongated eye and facial style specific to that court.",
    source:"National Museum, New Delhi"
  },
  {
    id:"company-school", name:"Company School Painting", period:"colonial", date:"c. 18th – 19th century CE",
    region:"Calcutta, Patna, Delhi, Madras", artForm:"Painting", material:"Paper",
    image: "images/company_school.jpg",
    summary:"A hybrid painting style developed by Indian artists working for European patrons, documenting natural history, occupations and daily life.",
    historicalContext:"Company painting emerged as Indian artists adapted traditional miniature techniques to the tastes and commissions of colonial-era patrons.",
    artisticFeatures:"Watercolour technique, documentary detail, and a blend of Indian pictorial convention with European illustrative style.",
    culturalSignificance:"These works are an important record of both artistic adaptation under colonial patronage and everyday life of the period.",
    interestingFact:"Company paintings were often produced in sets — for example, series illustrating different trades, castes or plant species.",
    source:"British Museum; Victoria and Albert Museum"
  },
  {
    id:"ravi-varma", name:"Raja Ravi Varma — Shakuntala", period:"modern", date:"1870 (painting created)",
    region:"Travancore / Pan-India", artForm:"Painting", material:"Mixed media",
    image: "images/ravi_varma.jpg",
    summary:"An oil painting by Raja Ravi Varma depicting Shakuntala, blending European academic painting technique with Indian mythological subject matter.",
    historicalContext:"Raja Ravi Varma is widely credited with popularising oil painting and academic realism for Indian mythological and historical subjects in the late 19th century.",
    artisticFeatures:"Naturalistic figure rendering, oil-on-canvas technique, and dramatic, narrative-driven composition drawn from classical literature.",
    culturalSignificance:"His work made mythological imagery widely accessible through prints, shaping popular visual culture across India for generations.",
    interestingFact:"Ravi Varma also founded one of India's earliest lithographic presses, allowing his paintings to be reproduced and distributed widely.",
    source:"Wikimedia Commons; various museum collections"
  },
  {
    id:"jamini-roy", name:"Jamini Roy — Folk-Inspired Painting", period:"modern", date:"early–mid 20th century CE",
    region:"Bengal", artForm:"Painting", material:"Mixed media",
    image: "images/jamini_roy.jpg",
    summary:"Bold, flat-colour paintings inspired by Bengali folk (Patua) art, created as a deliberate departure from academic realism.",
    historicalContext:"Working through the early-to-mid 20th century, Jamini Roy turned toward indigenous folk traditions as part of a broader search for a distinctly Indian modern visual language.",
    artisticFeatures:"Simplified flat forms, bold outlines, and a limited, earthy colour palette drawn from folk painting conventions.",
    culturalSignificance:"His work is often cited as an important bridge between rural folk traditions and urban Indian modernism.",
    interestingFact:"Roy trained initially in academic Western-style painting before deliberately shifting toward folk-inspired simplicity.",
    source:"National Gallery of Modern Art; Google Arts & Culture"
  },
  {
    id:"amrita-shergil", name:"Amrita Sher-Gil — Modernist Painting", period:"modern", date:"1930s CE",
    region:"Pan-India", artForm:"Painting", material:"Mixed media",
    image: "images/amrita_shergil.jpg",
    summary:"Expressive modernist paintings portraying everyday Indian life, combining European modernist training with Indian subject matter.",
    historicalContext:"Working mainly in the 1930s, Amrita Sher-Gil is generally regarded as a pioneering figure in Indian modern art following her training in Europe.",
    artisticFeatures:"Bold colour, expressive brushwork and an empathetic focus on ordinary people, particularly women, in rural and domestic settings.",
    culturalSignificance:"Her work is widely seen as a landmark bridge between European modernism and a distinctly Indian modern visual voice.",
    interestingFact:"She is officially recognised by the Archaeological Survey of India as a National Art Treasure artist, restricting export of her works.",
    source:"National Gallery of Modern Art"
  }
];

/* ---------- STATE ---------- */
let filteredArtifacts = [...artifacts];
let activeFilters = { period:null, artForm:null, material:null, region:null };
let searchTerm = "";
let currentModalId = null;

const periodByKey = Object.fromEntries(periods.map(p => [p.key, p]));

/* =========================================================
   INIT
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initNav();
  buildTimeline();
  buildPeriodSections();
  buildFilters();
  buildComparePickers();
  renderArtifacts();
  buildStats();
  initSearch();
  initRandom();
  initClearFilters();
  initModal();
  initCompare();
  initScrollSpy();
  document.getElementById("heroArtifactCount").textContent = artifacts.length + "+";
});

/* =========================================================
   LOADING SCREEN
   ========================================================= */
function initLoader(){
  const loader = document.getElementById("loader");
  const fill = document.getElementById("loaderFill");
  let progress = 0;
  const timer = setInterval(() => {
    progress += Math.random() * 22;
    if (progress >= 100){ progress = 100; clearInterval(timer); }
    fill.style.width = progress + "%";
  }, 120);
  window.addEventListener("load", () => {
    setTimeout(() => {
      fill.style.width = "100%";
      setTimeout(() => loader.classList.add("is-hidden"), 350);
    }, 500);
  });
  // fallback in case 'load' already fired
  setTimeout(() => loader.classList.add("is-hidden"), 2600);
}

/* =========================================================
   NAVIGATION
   ========================================================= */
function initNav(){
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    links.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }));
}

/* =========================================================
   TIMELINE (nodes + panel)
   ========================================================= */
function buildTimeline(){
  const wrap = document.getElementById("timelineNodes");
  wrap.innerHTML = periods.map((p,i) => `
    <button class="tl-node${i===0 ? ' is-active':''}" data-key="${p.key}" role="tab" aria-selected="${i===0}">
      <span class="tl-node__dot"></span>
      <span class="tl-node__name">${p.name}</span>
      <span class="tl-node__date">${p.dateRange}</span>
    </button>
  `).join("");

  wrap.querySelectorAll(".tl-node").forEach(node => {
    node.addEventListener("click", () => {
      setActiveTimelineNode(node.dataset.key);
      const target = document.getElementById("period-" + node.dataset.key);
      if (target) target.scrollIntoView({ behavior:"smooth", block:"start" });
    });
  });

  renderTimelinePanel(periods[0].key);
  updateTimelineProgress(0);
}

function setActiveTimelineNode(key){
  document.querySelectorAll(".tl-node").forEach(n => {
    const active = n.dataset.key === key;
    n.classList.toggle("is-active", active);
    n.setAttribute("aria-selected", active ? "true":"false");
  });
  renderTimelinePanel(key);
  const idx = periods.findIndex(p => p.key === key);
  updateTimelineProgress(idx);
}

function updateTimelineProgress(idx){
  const pct = periods.length <= 1 ? 100 : (idx / (periods.length - 1)) * 100;
  document.getElementById("timelineProgressFill").style.width = pct + "%";
}

function renderTimelinePanel(key){
  const p = periodByKey[key];
  const sample = artifacts.find(a => a.period === key && a.image);
  const panel = document.getElementById("timelinePanel");
  panel.innerHTML = `
    <div class="tl-panel-card">
      <div class="tl-panel-media">
        ${sample ? `<img src="${sample.image}" alt="${sample.name}" loading="lazy">`
                 : `<div style="color:rgba(242,234,217,.5);font-family:var(--font-display);font-size:15px;text-align:center;padding:20px;">Artifact image<br><small style="font-family:var(--font-body);font-size:11px;">representative example from ${p.name}</small></div>`}
      </div>
      <div class="tl-panel-body">
        <span class="eyebrow">${p.dateRange}</span>
        <h3>${p.name}</h3>
        <span class="date-range">${p.region}</span>
        <p>${p.overview}</p>
      </div>
    </div>
  `;
}

/* =========================================================
   PERIOD SECTIONS
   ========================================================= */
function buildPeriodSections(){
  const wrap = document.getElementById("periodSections");
  wrap.innerHTML = periods.map(p => {
    const sample = artifacts.find(a => a.period === p.key && a.image);
    return `
    <div class="period-block" id="period-${p.key}">
      <div class="period-block__media">
        ${sample ? `<img src="${sample.image}" alt="${sample.name}" loading="lazy">` : ``}
        <span class="period-block__label">${p.name}</span>
      </div>
      <div class="period-block__body">
        <span class="date-range">${p.dateRange}</span>
        <h3>${p.name}</h3>
        <p>${p.overview}</p>
        <p><strong>Geographic context:</strong> ${p.geography}</p>
        <p><strong>Artistic characteristics:</strong> ${p.characteristics}</p>
        <div class="period-block__meta">
          ${p.artForms.map(f=>`<span>${f}</span>`).join("")}
          ${p.materials.map(m=>`<span>${m}</span>`).join("")}
        </div>
        <button class="btn btn--outline period-explore-btn" data-key="${p.key}">Explore Artifacts</button>
      </div>
    </div>`;
  }).join("");

  wrap.querySelectorAll(".period-explore-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeFilters.period = btn.dataset.key;
      searchTerm = "";
      document.getElementById("searchInput").value = "";
      syncFilterChips();
      renderArtifacts();
      document.getElementById("artifacts").scrollIntoView({ behavior:"smooth", block:"start" });
    });
  });
}

/* =========================================================
   FILTERS
   ========================================================= */
function buildFilters(){
  const uniq = (arr) => [...new Set(arr)];
  const periodOptions = periods.map(p => ({ value:p.key, label:p.name }));
  const artFormOptions = uniq(artifacts.map(a => a.artForm)).map(v => ({ value:v, label:v }));
  const materialOptions = uniq(artifacts.map(a => a.material)).map(v => ({ value:v, label:v }));
  const regionOptions = uniq(artifacts.map(a => a.region)).map(v => ({ value:v, label:v }));

  fillChipGroup("filterPeriod", "period", periodOptions);
  fillChipGroup("filterArtForm", "artForm", artFormOptions);
  fillChipGroup("filterMaterial", "material", materialOptions);
  fillChipGroup("filterRegion", "region", regionOptions);
}

function fillChipGroup(containerId, filterKey, options){
  const container = document.getElementById(containerId);
  container.innerHTML = options.map(o => `<button class="btn--chip" data-filter="${filterKey}" data-value="${o.value}">${o.label}</button>`).join("");
  container.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.value;
      activeFilters[filterKey] = activeFilters[filterKey] === val ? null : val;
      syncFilterChips();
      renderArtifacts();
    });
  });
}

function syncFilterChips(){
  document.querySelectorAll(".btn--chip").forEach(btn => {
    const key = btn.dataset.filter;
    btn.classList.toggle("is-active", activeFilters[key] === btn.dataset.value);
  });
}

function initClearFilters(){
  document.getElementById("clearFiltersBtn").addEventListener("click", () => {
    activeFilters = { period:null, artForm:null, material:null, region:null };
    searchTerm = "";
    document.getElementById("searchInput").value = "";
    syncFilterChips();
    renderArtifacts();
  });
}

/* =========================================================
   SEARCH
   ========================================================= */
function initSearch(){
  const input = document.getElementById("searchInput");
  input.addEventListener("input", () => {
    searchTerm = input.value.trim().toLowerCase();
    renderArtifacts();
  });
}

/* =========================================================
   RENDER ARTIFACT GRID
   ========================================================= */
function computeFiltered(){
  return artifacts.filter(a => {
    if (activeFilters.period && a.period !== activeFilters.period) return false;
    if (activeFilters.artForm && a.artForm !== activeFilters.artForm) return false;
    if (activeFilters.material && a.material !== activeFilters.material) return false;
    if (activeFilters.region && a.region !== activeFilters.region) return false;
    if (searchTerm){
      const hay = (a.name + " " + periodByKey[a.period].name + " " + a.region + " " + a.artForm + " " + a.summary).toLowerCase();
      if (!hay.includes(searchTerm)) return false;
    }
    return true;
  });
}

function renderArtifacts(){
  filteredArtifacts = computeFiltered();
  const grid = document.getElementById("artifactGrid");
  document.getElementById("resultCount").textContent = `Showing ${filteredArtifacts.length} of ${artifacts.length} artifacts`;

  if (filteredArtifacts.length === 0){
    grid.innerHTML = `<div class="artifact-grid__empty">No artifacts match your search or filters. Try clearing filters.</div>`;
    return;
  }

  grid.innerHTML = filteredArtifacts.map(a => `
    <article class="artifact-card">
      <div class="artifact-card__media">
        ${a.image
          ? `<img src="${a.image}" alt="${a.name}" loading="lazy">`
          : `<div class="artifact-card__placeholder"><span>Artifact Image</span><small>Replace with museum / public-domain image</small></div>`}
        <span class="artifact-card__period-tag">${periodByKey[a.period].name}</span>
      </div>
      <div class="artifact-card__body">
        <h3>${a.name}</h3>
        <span class="artifact-card__meta">${a.date} · ${a.region}</span>
        <p>${a.summary}</p>
        <button class="artifact-card__explore" data-id="${a.id}">Explore Artifact <span>→</span></button>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".artifact-card__explore").forEach(btn => {
    btn.addEventListener("click", () => openModal(btn.dataset.id));
  });
}

/* =========================================================
   STATS
   ========================================================= */
function buildStats(){
  const regions = new Set(artifacts.map(a => a.region)).size;
  const grid = document.getElementById("statsGrid");
  grid.innerHTML = `
    <div class="stat-item"><span class="num">${artifacts.length}+</span><span class="label">Artifacts</span></div>
    <div class="stat-item"><span class="num">${periods.length}</span><span class="label">Periods</span></div>
    <div class="stat-item"><span class="num">${regions}</span><span class="label">Regions</span></div>
    <div class="stat-item"><span class="num">5000+</span><span class="label">Centuries of History</span></div>
  `;
}

/* =========================================================
   RANDOM ARTIFACT
   ========================================================= */
function initRandom(){
  document.getElementById("randomBtn").addEventListener("click", () => {
    const random = artifacts[Math.floor(Math.random() * artifacts.length)];
    openModal(random.id);
  });
}

/* =========================================================
   MODAL
   ========================================================= */
function initModal(){
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("modalBackdrop").addEventListener("click", closeModal);
  document.getElementById("modalPrev").addEventListener("click", () => stepModal(-1));
  document.getElementById("modalNext").addEventListener("click", () => stepModal(1));
  document.addEventListener("keydown", (e) => {
    if (!document.getElementById("artifactModal").classList.contains("is-open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") stepModal(-1);
    if (e.key === "ArrowRight") stepModal(1);
  });
}

function openModal(id){
  currentModalId = id;
  renderModal(id);
  const modal = document.getElementById("artifactModal");
  modal.classList.add("is-open");
  document.body.style.overflow = "hidden";
}

function closeModal(){
  document.getElementById("artifactModal").classList.remove("is-open");
  document.body.style.overflow = "";
}

function stepModal(dir){
  const pool = filteredArtifacts.length ? filteredArtifacts : artifacts;
  const idx = pool.findIndex(a => a.id === currentModalId);
  const nextIdx = (idx + dir + pool.length) % pool.length;
  currentModalId = pool[nextIdx].id;
  renderModal(currentModalId);
}

function renderModal(id){
  const a = artifacts.find(x => x.id === id);
  const p = periodByKey[a.period];
  const scroll = document.getElementById("modalScroll");
  scroll.scrollTop = 0;
  scroll.innerHTML = `
    <div class="modal-media">
      ${a.image
        ? `<img src="${a.image}" alt="${a.name}" loading="lazy">`
        : `<div class="artifact-card__placeholder"><span>Artifact Image</span><small>Replace with museum / public-domain image</small></div>`}
    </div>
    <div class="modal-body">
      <span class="eyebrow">${p.name}</span>
      <h2 id="modalTitle">${a.name}</h2>
      <div class="modal-meta">
        <div><span>Period</span><span>${p.name}</span></div>
        <div><span>Date</span><span>${a.date}</span></div>
        <div><span>Region</span><span>${a.region}</span></div>
        <div><span>Art Form</span><span>${a.artForm}</span></div>
        <div><span>Material</span><span>${a.material}</span></div>
      </div>
      <div class="modal-section"><h4>Historical Context</h4><p>${a.historicalContext}</p></div>
      <div class="modal-section"><h4>Artistic Features</h4><p>${a.artisticFeatures}</p></div>
      <div class="modal-section"><h4>Cultural Significance</h4><p>${a.culturalSignificance}</p></div>
      <div class="modal-section"><h4>Why It Matters</h4><p>${a.culturalSignificance}</p></div>
      <div class="modal-section"><h4>Interesting Fact</h4><p>${a.interestingFact}</p></div>
      <p class="modal-source">Source: ${a.source}</p>
    </div>
  `;
}

/* =========================================================
   COMPARISON
   ========================================================= */
function buildComparePickers(){
  const optionsHtml = artifacts.map(a => `<option value="${a.id}">${a.name}</option>`).join("");
  const selA = document.getElementById("compareA");
  const selB = document.getElementById("compareB");
  selA.innerHTML = optionsHtml;
  selB.innerHTML = optionsHtml;
  selA.value = artifacts[1] ? artifacts[1].id : artifacts[0].id;
  selB.value = artifacts[9] ? artifacts[9].id : artifacts[0].id;
}

function initCompare(){
  document.getElementById("compareA").addEventListener("change", renderCompareTable);
  document.getElementById("compareB").addEventListener("change", renderCompareTable);
  renderCompareTable();
}

function renderCompareTable(){
  const a = artifacts.find(x => x.id === document.getElementById("compareA").value);
  const b = artifacts.find(x => x.id === document.getElementById("compareB").value);
  const wrap = document.getElementById("compareTableWrap");
  if (!a || !b){ wrap.innerHTML = `<p class="compare__placeholder">Choose two artifacts to compare.</p>`; return; }

  const rows = [
    ["Period", periodByKey[a.period].name, periodByKey[b.period].name],
    ["Date", a.date, b.date],
    ["Region", a.region, b.region],
    ["Art Form", a.artForm, b.artForm],
    ["Material", a.material, b.material],
    ["Cultural Significance", a.culturalSignificance, b.culturalSignificance],
    ["Interesting Fact", a.interestingFact, b.interestingFact]
  ];

  wrap.innerHTML = `
    <div class="compare-visuals">
      <div class="compare-card">
        <div class="compare-card__img-wrap">
          <img src="${a.image}" alt="${a.name}" loading="lazy">
        </div>
        <h4>${a.name}</h4>
        <span class="compare-card__tag">${periodByKey[a.period].name}</span>
      </div>
      <div class="compare-card">
        <div class="compare-card__img-wrap">
          <img src="${b.image}" alt="${b.name}" loading="lazy">
        </div>
        <h4>${b.name}</h4>
        <span class="compare-card__tag">${periodByKey[b.period].name}</span>
      </div>
    </div>
    <table class="compare-table">
      <thead><tr><th>Feature</th><th>${a.name}</th><th>${b.name}</th></tr></thead>
      <tbody>
        ${rows.map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}
      </tbody>
    </table>
  `;
}

/* =========================================================
   SCROLL SPY — "You are exploring" + nav background
   ========================================================= */
function initScrollSpy(){
  const indicator = document.getElementById("periodIndicator");
  const nameEl = document.getElementById("periodIndicatorName");
  const blocks = () => Array.from(document.querySelectorAll(".period-block"));

  const onScroll = () => {
    const inTimelineZone = window.scrollY > document.getElementById("timeline").offsetTop - 200 &&
                            window.scrollY < document.getElementById("references").offsetTop;
    let current = null;
    blocks().forEach(block => {
      const rect = block.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.6 && rect.bottom > window.innerHeight * 0.2){
        current = block.id.replace("period-", "");
      }
    });
    if (current && inTimelineZone){
      indicator.classList.add("is-visible");
      nameEl.textContent = periodByKey[current].name;
      setActiveTimelineNode(current);
    } else {
      indicator.classList.remove("is-visible");
    }
  };

  window.addEventListener("scroll", onScroll, { passive:true });
}
