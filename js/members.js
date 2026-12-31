/* ==========================================================================
   BNI® Business Developers — Members Directory (41 Members as at 19/12/2026)
   Source: BNI Business Developers - Member Directory.docx & BNI Member Photos/
   ========================================================================== */

(function () {
  "use strict";

  document.documentElement.classList.add("js-ready");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const MEMBERS = [
    /* 1. Building & Construction (9) */
    {
      name: "Aaron Dalm",
      business: "Dalm & Co Roofing",
      group: "Building & Construction",
      category: "Roofing, residential",
      photo: "BNI Member Photos/aaron-dalm.jpg",
      whatTheyDo: "Residential roofing services. Full business summary to confirm with the member.",
      idealReferral: "To confirm with member",
      phone: "",
      website: "",
      note: "Website & phone to confirm"
    },
    {
      name: "Chris James",
      business: "Proud Homes",
      group: "Building & Construction",
      category: "Handyman",
      photo: "BNI Member Photos/chris-james.jpg",
      whatTheyDo: "Handyman and property maintenance across Melbourne: repairs, small renovations, painting, carpentry and NDIS support.",
      idealReferral: "To confirm with member",
      phone: "133 498",
      website: "https://proudhomes.com.au"
    },
    {
      name: "Damien Di Martino",
      business: "DJD Electrics",
      group: "Building & Construction",
      category: "Electrician, commercial",
      photo: "BNI Member Photos/damien-di-martino.jpg",
      whatTheyDo: "Commercial electrical maintenance, installations, lighting and data, with 24-hour emergency call-outs.",
      idealReferral: "To confirm with member",
      phone: "03 8819 1596",
      website: "https://djdelectrics.com.au"
    },
    {
      name: "Douglas (Doug) Blackwell",
      role: "Vice President",
      business: "Blackwell Construction",
      group: "Building & Construction",
      category: "Builder, renovations",
      photo: "BNI Member Photos/douglas-blackwell.jpg",
      whatTheyDo: "Family-owned builder doing renovations, extensions and period home restorations in the Yarra Valley and Melbourne's eastern suburbs.",
      idealReferral: "To confirm with member",
      phone: "0412 548 316",
      website: "https://blackwellconstruction.com.au"
    },
    {
      name: "Edward (Eddie) Lau",
      business: "Teaslec Energy Solutions",
      group: "Building & Construction",
      category: "Solar energy services",
      photo: "BNI Member Photos/edward-lau.jpg",
      whatTheyDo: "Solar panels, batteries, EV chargers and electrical work for homes and businesses.",
      idealReferral: "To confirm with member",
      phone: "1300 044 121",
      website: "https://teaslec.com.au"
    },
    {
      name: "Hamid Fazli",
      business: "Unilux Painting Melbourne",
      group: "Building & Construction",
      category: "Painter, residential",
      photo: "BNI Member Photos/hamid-fazli.jpg",
      whatTheyDo: "Interior and exterior painting for Melbourne homes, shops and offices.",
      idealReferral: "To confirm with member",
      phone: "0469 639 388",
      website: "https://uniluxpaintingmelbourne.com.au"
    },
    {
      name: "Jits Bhikha",
      business: "Presh & Clean",
      group: "Building & Construction",
      category: "High pressure cleaning",
      photo: "",
      whatTheyDo: "Pressure washing for driveways, brick, concrete and commercial sites, plus end of lease cleaning.",
      idealReferral: "To confirm with member",
      phone: "0404 116 156",
      website: "https://preshandclean.com.au"
    },
    {
      name: "Sam Coutts",
      business: "Brighter Visions Pty Ltd",
      group: "Building & Construction",
      category: "Electrician, residential",
      photo: "BNI Member Photos/sam-coutts.jpg",
      whatTheyDo: "Residential electrical work: repairs, switchboard upgrades, LED and outdoor lighting, and renovations.",
      idealReferral: "To confirm with member",
      phone: "0477 191 793",
      website: "https://brightervisions.com.au"
    },
    {
      name: "Tom Heenan",
      business: "Eastern Edge Plumbing",
      group: "Building & Construction",
      category: "Plumbing, residential",
      photo: "",
      whatTheyDo: "Drainage and plumbing in the Yarra Valley and eastern suburbs: blocked drains, CCTV inspections, sewer and stormwater.",
      idealReferral: "To confirm with member",
      phone: "0438 766 260",
      website: "https://easternedgeplumbing.com.au"
    },

    /* 2. Property, Home & Trade Supplies (7) */
    {
      name: "David Van Den Bovenkamp",
      business: "Zenith Australia Real Estate",
      group: "Property, Home & Trade Supplies",
      category: "Real estate agent, residential",
      photo: "BNI Member Photos/david-van-den-bovenkamp.jpg",
      whatTheyDo: "Residential real estate agent. Full description to confirm with the member.",
      idealReferral: "To confirm with member",
      phone: "",
      website: "https://zenithfn.com"
    },
    {
      name: "Edmund Tyminski",
      business: "Jim's Mowing Ringwood East Central",
      group: "Property, Home & Trade Supplies",
      category: "Gardener",
      photo: "",
      whatTheyDo: "Lawn mowing and gardening franchise. Services and areas covered to confirm with the member.",
      idealReferral: "To confirm with member",
      phone: "",
      website: ""
    },
    {
      name: "Flora Jamareh",
      business: "Jim's Cleaning",
      group: "Property, Home & Trade Supplies",
      category: "Cleaning services, commercial",
      photo: "BNI Member Photos/flora-jamareh.jpg",
      whatTheyDo: "Commercial cleaning franchise. Services and areas covered to confirm with the member.",
      idealReferral: "To confirm with member",
      phone: "",
      website: ""
    },
    {
      name: "Harshit Mathur",
      business: "Empowered Buyers Agency",
      group: "Property, Home & Trade Supplies",
      category: "Buyers agent",
      photo: "BNI Member Photos/harshit-mathur.jpg",
      whatTheyDo: "Helps first home buyers and property investors find, negotiate and buy property across Australia.",
      idealReferral: "To confirm with member",
      phone: "0411 557 605",
      website: "https://empoweredbuyers.com.au"
    },
    {
      name: "Nam Nguyen",
      business: "Timber M8 Pty Ltd",
      group: "Property, Home & Trade Supplies",
      category: "Building materials",
      photo: "BNI Member Photos/nam-nguyen.jpg",
      whatTheyDo: "Online timber supplier for builders, tradies and renovators: decking, cladding, flooring, fencing and structural timber.",
      idealReferral: "To confirm with member",
      phone: "0431 664 988",
      website: "https://timberm8.com.au"
    },
    {
      name: "Pat Dyson",
      business: "WizardTree Consulting",
      group: "Property, Home & Trade Supplies",
      category: "Arborist",
      photo: "",
      whatTheyDo: "Tree consulting and expert reports, including tree risk assessments and construction impact assessments.",
      idealReferral: "To confirm with member",
      phone: "0451 431 292",
      website: "https://wizardtreeconsulting.com.au"
    },
    {
      name: "Raghib Boctor",
      business: "Jim's Building Inspections",
      group: "Property, Home & Trade Supplies",
      category: "Property inspection",
      photo: "",
      whatTheyDo: "Building inspection franchise covering building, pest, pool and dilapidation reports.",
      idealReferral: "To confirm with member",
      phone: "131 546",
      website: "https://jimsbuildinginspections.com.au"
    },

    /* 3. Finance & Insurance (6) */
    {
      name: "Bill Jackson",
      business: "Bold Wealth",
      group: "Finance & Insurance",
      category: "Financial adviser, wealth and superannuation",
      photo: "BNI Member Photos/bill-jackson.jpg",
      whatTheyDo: "Financial advice on building wealth, retirement, family finances and sustainable investing.",
      idealReferral: "To confirm with member",
      phone: "",
      website: "https://boldwealth.com.au"
    },
    {
      name: "John Fyfe",
      business: "Corporate Finance P/L",
      group: "Finance & Insurance",
      category: "Asset finance",
      photo: "",
      whatTheyDo: "Asset and heavy equipment finance for businesses. The company has been financing Australian industry since 1972.",
      idealReferral: "To confirm with member",
      phone: "1300 737 692",
      website: "https://corporatefinance.com.au"
    },
    {
      name: "Mark Wigg",
      business: "The Finance Market",
      group: "Finance & Insurance",
      category: "Residential mortgage broker",
      photo: "BNI Member Photos/mark-wigg.jpg",
      whatTheyDo: "Independent mortgage brokers for home loans, construction finance and investment property lending.",
      idealReferral: "To confirm with member",
      phone: "03 9897 4836",
      website: "https://financemarket.com.au"
    },
    {
      name: "Paul Hesse",
      business: "Hesse Insurance Solutions",
      group: "Finance & Insurance",
      category: "Insurance, commercial",
      photo: "BNI Member Photos/paul-hesse.jpg",
      whatTheyDo: "Commercial insurance services. Website and description to confirm with the member.",
      idealReferral: "To confirm with member",
      phone: "",
      website: ""
    },
    {
      name: "Rajat (Raj) Kumar",
      business: "Finance Circle Group",
      group: "Finance & Insurance",
      category: "Commercial loans",
      photo: "BNI Member Photos/rajat-kumar.jpg",
      whatTheyDo: "Home loans, business finance, SMSF loans and investment advice.",
      idealReferral: "To confirm with member",
      phone: "1300 324 669",
      website: "https://financecirclegroup.com.au"
    },
    {
      name: "Ray Wang",
      business: "LUCA Plus",
      group: "Finance & Insurance",
      category: "Credit payment",
      photo: "BNI Member Photos/ray-wang.jpg",
      whatTheyDo: "Short-term credit that lets eligible businesses pay supplier bills over time.",
      idealReferral: "To confirm with member",
      phone: "03 9005 5308",
      website: "https://lucaplus.com"
    },

    /* 4. Legal & Accounting (7) */
    {
      name: "Amanda Morton",
      business: "Morton Legal Consulting",
      group: "Legal & Accounting",
      category: "Lawyer, wills and estates",
      photo: "BNI Member Photos/amanda-morton.jpg",
      whatTheyDo: "Estate planning, trusts, tax law and family business succession, with mobile and weekend appointments.",
      idealReferral: "To confirm with member",
      phone: "0421 000 195",
      website: "https://mortonlegal.com.au"
    },
    {
      name: "Angela Christiansen",
      business: "New Vogue Conveyancing",
      group: "Legal & Accounting",
      category: "Conveyancing",
      photo: "BNI Member Photos/angela-christiansen.jpg",
      whatTheyDo: "Conveyancing across Victoria for sales, purchases, off-market transfers and subdivisions.",
      idealReferral: "To confirm with member",
      phone: "",
      website: "https://nvconvey.com.au"
    },
    {
      name: "Danielle Paul",
      business: "McDonald Legal",
      group: "Legal & Accounting",
      category: "Lawyer, commercial litigation",
      photo: "BNI Member Photos/danielle-paul.jpg",
      whatTheyDo: "Law firm covering commercial, family and property law. Danielle's BNI category is commercial litigation.",
      idealReferral: "To confirm with member",
      phone: "03 9070 1107",
      website: "https://mcdonaldlegal.com.au"
    },
    {
      name: "Dianne Grace",
      business: "Dianne Grace Family Law",
      group: "Legal & Accounting",
      category: "Lawyer, family law",
      photo: "",
      whatTheyDo: "Family law only, based in Doncaster East.",
      idealReferral: "To confirm with member",
      phone: "03 9008 7484",
      website: "https://dgfl.com.au"
    },
    {
      name: "Janine Wright",
      role: "Secretary/Treasurer",
      business: "Right Choice Business Services",
      group: "Legal & Accounting",
      category: "Bookkeeping",
      photo: "BNI Member Photos/janine-wright.png",
      whatTheyDo: "Bookkeeping and registered BAS agents for small businesses.",
      idealReferral: "To confirm with member",
      phone: "03 8592 1941",
      website: "https://rcbs.com.au"
    },
    {
      name: "Justin Gray",
      business: "CBQ Accounting Pty Ltd",
      group: "Legal & Accounting",
      category: "Accounting, business services",
      photo: "BNI Member Photos/justin-gray.jpg",
      whatTheyDo: "Small business accountants helping owners manage tax and stay in control of their finances.",
      idealReferral: "To confirm with member",
      phone: "03 9739 4139",
      website: "https://cbqfinancialservices.com"
    },
    {
      name: "Mehdi Soodi",
      business: "Ahura Lawyers",
      group: "Legal & Accounting",
      category: "Lawyer, commercial transactions",
      photo: "BNI Member Photos/mehdi-soodi.jpg",
      whatTheyDo: "Commercial, employment, IP, leasing, conveyancing and estate planning law across Melbourne and Victoria.",
      idealReferral: "To confirm with member",
      phone: "03 8740 7036",
      website: "https://ahuralawyers.com.au"
    },

    /* 5. Marketing, Print & Web (5) */
    {
      name: "Alison Evans",
      business: "Pinpoint Local",
      group: "Marketing, Print & Web",
      category: "Digital marketing (specialty to be confirmed)",
      photo: "BNI Member Photos/alison-evans.jpg",
      whatTheyDo: "Google Business Profile management and local SEO for Melbourne businesses.",
      idealReferral: "To confirm with member",
      phone: "03 9021 3555",
      website: "https://pinpointlocalbusiness.com.au"
    },
    {
      name: "Jose Chavez",
      business: "Ready to Rank",
      group: "Marketing, Print & Web",
      category: "Search engine optimisation",
      photo: "BNI Member Photos/jose-chavez.jpg",
      whatTheyDo: "SEO agency that helps businesses get found on Google.",
      idealReferral: "To confirm with member",
      phone: "0407 368 652",
      website: "https://readytorank.com.au"
    },
    {
      name: "Kate Cunden",
      business: "Minuteman Press Mitcham",
      group: "Marketing, Print & Web",
      category: "Printer, digital",
      photo: "BNI Member Photos/kate-cunden.jpg",
      whatTheyDo: "Printing, signs, banners and promotional products from Nunawading.",
      idealReferral: "To confirm with member",
      phone: "03 9873 2888",
      website: "https://minuteman.com/au/locations/vic/nunawading"
    },
    {
      name: "Mik Becker",
      business: "I Spy Design",
      group: "Marketing, Print & Web",
      category: "Web developer",
      photo: "BNI Member Photos/mik-becker.jpg",
      whatTheyDo: "Website design studio and marketing consultancy based in Eltham, including branding and graphic design.",
      idealReferral: "To confirm with member",
      phone: "0410 442 728",
      website: "https://ispydesign.com.au"
    },
    {
      name: "Sini Panagiotou",
      business: "Savvas Studio",
      group: "Marketing, Print & Web",
      category: "Social media marketing",
      photo: "BNI Member Photos/sini-panagiotou.jpg",
      whatTheyDo: "Video, creative and social media content.",
      idealReferral: "To confirm with member",
      phone: "",
      website: "https://savvasstudio.com"
    },

    /* 6. Technology & Security (4) */
    {
      name: "Adam Kouwatli",
      business: "Metadata",
      group: "Technology & Security",
      category: "IT support services",
      photo: "BNI Member Photos/adam-kouwatli.jpg",
      whatTheyDo: "Managed IT, cyber security, backup, cloud phones and internet for businesses.",
      idealReferral: "To confirm with member",
      phone: "1300 997 715",
      website: "https://metadata.au"
    },
    {
      name: "Andrew Ottewill",
      business: "Hexagon Valley",
      group: "Technology & Security",
      category: "CCTV",
      photo: "BNI Member Photos/andrew-ottewill.jpg",
      whatTheyDo: "Security cameras, alarms, access control, AV and digital signage across Melbourne and the Mid North Coast.",
      idealReferral: "To confirm with member",
      phone: "1300 439 246",
      website: "https://hexagonvalley.com.au"
    },
    {
      name: "John Cheung",
      role: "President",
      business: "KaeTel",
      group: "Technology & Security",
      category: "Telecommunications",
      photo: "BNI Member Photos/john-cheung.jpg",
      whatTheyDo: "Internet, mobile and phone services for homes and businesses.",
      idealReferral: "To confirm with member",
      phone: "1300 577 301",
      website: "https://kaetel.com.au"
    },
    {
      name: "Zhi Goh",
      business: "Zeev Robotics",
      group: "Technology & Security",
      category: "Industrial automation",
      photo: "BNI Member Photos/zhi-goh.jpg",
      whatTheyDo: "Industrial automation. Full description to confirm with the member.",
      idealReferral: "To confirm with member",
      phone: "",
      website: "https://zeevrobotics.com"
    },

    /* 7. Health, Coaching & Automotive (3) */
    {
      name: "Michael Grant",
      business: "Rapid Tune Kilsyth",
      group: "Health, Coaching & Automotive",
      category: "Automotive service and repairs",
      photo: "",
      whatTheyDo: "Car servicing and repairs in Kilsyth. Full service list to confirm with the member.",
      idealReferral: "To confirm with member",
      phone: "",
      website: "https://rapidtune.com.au"
    },
    {
      name: "Niraj de Silva",
      business: "Nudge Osteopathy",
      group: "Health, Coaching & Automotive",
      category: "Osteopath",
      photo: "BNI Member Photos/niraj-de-silva.jpg",
      whatTheyDo: "Osteopathy in Wantirna for back pain, neck pain, headaches and sports injuries.",
      idealReferral: "To confirm with member",
      phone: "03 9720 2640",
      website: "https://nudgeosteopathy.com"
    },
    {
      name: "Sesh Iyer",
      business: "Riga Business Coaching",
      group: "Health, Coaching & Automotive",
      category: "Business coach",
      photo: "BNI Member Photos/sesh-iyer.jpg",
      whatTheyDo: "Business coaching for service businesses, covering strategy, sales and systems.",
      idealReferral: "To confirm with member",
      phone: "0423 499 054",
      website: "https://rigabusinesscoaching.com"
    }
  ];

  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileCloseBtn = document.getElementById("mobile-close-btn");

  const gridEl = document.getElementById("directory-grid");
  const emptyEl = document.getElementById("directory-empty");
  const countEl = document.getElementById("directory-count");
  const searchInput = document.getElementById("member-search");
  const clearSearchBtn = document.getElementById("clear-search-btn");
  const filterChips = Array.from(document.querySelectorAll(".filter-chip[data-group]"));
  const resetFiltersBtn = document.getElementById("reset-filters-btn");

  let activeGroup = "All";
  let searchQuery = "";

  /* ------------------------------------------------------------------------
     Sticky Header & Mobile Drawer
     ------------------------------------------------------------------------ */
  function updateHeaderScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 18);
  }
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  function setNavOpen(open) {
    if (!navToggle || !mobileDrawer) return;
    navToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open && mobileCloseBtn) mobileCloseBtn.focus();
    else if (!open) navToggle.focus();
  }

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener("click", function () {
      setNavOpen(true);
    });
    if (mobileCloseBtn) {
      mobileCloseBtn.addEventListener("click", function () {
        setNavOpen(false);
      });
    }
    mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1120 && mobileDrawer.classList.contains("is-open")) {
        setNavOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function cleanTel(phone) {
    return phone.replace(/[^+\d]/g, "");
  }

  function attachPointerGlow(container) {
    if (prefersReducedMotion || !window.matchMedia("(pointer: fine)").matches) return;
    container.querySelectorAll(".interactive-card").forEach(function (card) {
      card.addEventListener("mousemove", function (event) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", event.clientX - rect.left + "px");
        card.style.setProperty("--my", event.clientY - rect.top + "px");
      });
    });
  }

  /* ------------------------------------------------------------------------
     Render Member Directory Cards
     ------------------------------------------------------------------------ */
  function renderMembers() {
    if (!gridEl) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = MEMBERS.map(function (m, idx) {
      return { member: m, index: idx };
    }).filter(function (entry) {
      const m = entry.member;
      const matchesGroup = activeGroup === "All" || m.group === activeGroup;
      if (!matchesGroup) return false;
      if (!q) return true;
      const haystack = [m.name, m.business, m.category, m.group, m.whatTheyDo, m.role || ""].join(" ").toLowerCase();
      return haystack.indexOf(q) !== -1;
    });

    if (countEl) {
      countEl.textContent = "Showing " + filtered.length + " of " + MEMBERS.length + " members";
    }

    if (filtered.length === 0) {
      gridEl.innerHTML = "";
      gridEl.hidden = true;
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    gridEl.hidden = false;
    if (emptyEl) emptyEl.hidden = true;

    gridEl.innerHTML = filtered.map(function (entry) {
      const m = entry.member;
      const subMeta = m.role ? m.role + " \u2022 " + m.category : m.category;

      const photoMarkup = m.photo
        ? '<img src="' + escapeHtml(m.photo) + '" alt="' + escapeHtml(m.name + ", " + m.business) + '" class="leader-avatar leader-avatar-top" width="264" height="264" loading="lazy">'
        : '<div class="leader-avatar-placeholder" aria-label="Photo coming soon"><svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="24" r="11" stroke="currentColor" stroke-width="2"/><path d="M14 54c0-9.941 8.059-18 18-18s18 8.059 18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div>';

      const businessMarkup = m.website
        ? '<a href="' + escapeHtml(m.website) + '" target="_blank" rel="noopener noreferrer" class="leader-company">' + escapeHtml(m.business) + "</a>"
        : '<span class="leader-company leader-company-static">' + escapeHtml(m.business) + "</span>";

      const phoneAction = m.phone
        ? '<a href="tel:' + escapeHtml(cleanTel(m.phone)) + '" class="leader-icon-btn" title="Call ' + escapeHtml(m.phone) + '" aria-label="Call ' + escapeHtml(m.name) + " on " + escapeHtml(m.phone) + '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
              '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>' +
            "</svg>" +
          "</a>"
        : "";

      const webAction = m.website
        ? '<a href="' + escapeHtml(m.website) + '" target="_blank" rel="noopener noreferrer" class="leader-icon-btn" title="Visit website" aria-label="Visit ' + escapeHtml(m.business) + ' website">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
              '<circle cx="12" cy="12" r="10"/>' +
              '<line x1="2" y1="12" x2="22" y2="12"/>' +
              '<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>' +
            "</svg>" +
          "</a>"
        : "";

      return (
        '<div class="leader-column">' +
          '<article class="leader-card interactive-card">' +
            '<div class="leader-avatar-wrap">' +
              photoMarkup +
            "</div>" +
            '<h2 class="leader-name">' +
              '<button type="button" class="leader-name-btn" data-profile-index="' + entry.index + '">' + escapeHtml(m.name) + "</button>" +
            "</h2>" +
            '<p class="leader-role">' + escapeHtml(subMeta) + "</p>" +
            businessMarkup +
            '<div class="leader-footer">' +
              '<div class="leader-actions">' +
                phoneAction +
                webAction +
              "</div>" +
              '<button type="button" class="leader-profile-link" data-profile-index="' + entry.index + '">' +
                "<span>View Profile</span>" +
                '<span aria-hidden="true">&rsaquo;</span>' +
              "</button>" +
            "</div>" +
          "</article>" +
        "</div>"
      );
    }).join("");

    attachPointerGlow(gridEl);
  }

  /* ------------------------------------------------------------------------
     Search & Filter Event Listeners
     ------------------------------------------------------------------------ */
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      searchQuery = searchInput.value;
      if (clearSearchBtn) clearSearchBtn.hidden = searchQuery.length === 0;
      renderMembers();
    });
  }

  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener("click", function () {
      searchInput.value = "";
      searchQuery = "";
      clearSearchBtn.hidden = true;
      renderMembers();
      searchInput.focus();
    });
  }

  filterChips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      activeGroup = chip.getAttribute("data-group") || "All";
      filterChips.forEach(function (c) {
        c.classList.toggle("is-active", c === chip);
      });
      renderMembers();
    });
  });

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", function () {
      activeGroup = "All";
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      if (clearSearchBtn) clearSearchBtn.hidden = true;
      filterChips.forEach(function (c) {
        c.classList.toggle("is-active", c.getAttribute("data-group") === "All");
      });
      renderMembers();
    });
  }

  /* ------------------------------------------------------------------------
     Member Profile Modal
     ------------------------------------------------------------------------ */
  const memberModal = document.getElementById("member-modal");
  const memberModalGroup = document.getElementById("member-modal-group");
  const memberModalBody = document.getElementById("member-modal-body");
  const closeMemberModalBtn = document.getElementById("close-member-modal");
  let lastMemberFocus = null;

  function openMemberModal(idx) {
    const m = MEMBERS[idx];
    if (!m || !memberModal || !memberModalBody) return;
    lastMemberFocus = document.activeElement;
    if (memberModalGroup) memberModalGroup.textContent = m.group;

    const photoHtml = m.photo
      ? '<img src="' + escapeHtml(m.photo) + '" alt="' + escapeHtml(m.name) + '" class="modal-member-photo" width="120" height="120">'
      : '<div class="modal-member-photo modal-member-photo-empty">Photo coming soon</div>';

    const phoneHtml = m.phone
      ? '<a href="tel:' + escapeHtml(cleanTel(m.phone)) + '">' + escapeHtml(m.phone) + "</a>"
      : "To confirm with member";

    const webBtnHtml = m.website
      ? '<a href="' + escapeHtml(m.website) + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-pill">Visit Website &rarr;</a>'
      : '<span class="placeholder-tag">Website to confirm</span>';

    memberModalBody.innerHTML =
      '<div class="modal-member-head">' +
        photoHtml +
        "<div>" +
          '<span class="member-category">' + escapeHtml(m.category) + "</span>" +
          '<h2 id="member-modal-business" class="modal-title">' + escapeHtml(m.business) + "</h2>" +
          '<p class="member-name">' + escapeHtml(m.name) + (m.role ? " &bull; " + escapeHtml(m.role) : "") + "</p>" +
        "</div>" +
      "</div>" +
      '<p class="body-copy">' + escapeHtml(m.whatTheyDo) + "</p>" +
      '<div class="modal-summary">' +
        "<p><strong>Business Logo:</strong> Logo to confirm</p>" +
        "<p><strong>Ideal Referral:</strong> " + escapeHtml(m.idealReferral) + "</p>" +
        "<p><strong>Phone:</strong> " + phoneHtml + "</p>" +
      "</div>" +
      '<div class="modal-actions modal-actions-split">' +
        webBtnHtml +
        '<button type="button" class="btn btn-outline btn-pill" id="modal-member-done">Close</button>' +
      "</div>";

    memberModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeMemberModalBtn) closeMemberModalBtn.focus();

    const doneBtn = document.getElementById("modal-member-done");
    if (doneBtn) doneBtn.addEventListener("click", closeMemberModal);
  }

  function closeMemberModal() {
    if (!memberModal) return;
    memberModal.hidden = true;
    document.body.style.overflow = "";
    if (lastMemberFocus && typeof lastMemberFocus.focus === "function") {
      lastMemberFocus.focus();
    }
  }

  if (gridEl) {
    gridEl.addEventListener("click", function (event) {
      const trigger = event.target.closest("[data-profile-index]");
      if (!trigger) return;
      const idx = Number(trigger.getAttribute("data-profile-index"));
      if (!Number.isNaN(idx)) openMemberModal(idx);
    });
  }

  if (closeMemberModalBtn) {
    closeMemberModalBtn.addEventListener("click", closeMemberModal);
  }

  if (memberModal) {
    memberModal.addEventListener("click", function (event) {
      if (event.target === memberModal) closeMemberModal();
    });
  }

  /* ------------------------------------------------------------------------
     Book a Visit Preview Modal
     ------------------------------------------------------------------------ */
  const visitModal = document.getElementById("visit-modal");
  const openVisitHeaderBtn = document.getElementById("open-visit-modal-header");
  const openVisitCtaBtn = document.getElementById("open-visit-modal-cta");
  const closeVisitBtn = document.getElementById("close-visit-modal");
  const confirmVisitBtn = document.getElementById("confirm-visit-modal");
  let lastVisitFocus = null;

  function openVisitModal() {
    if (!visitModal) return;
    lastVisitFocus = document.activeElement;
    visitModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeVisitBtn) closeVisitBtn.focus();
  }

  function closeVisitModal() {
    if (!visitModal) return;
    visitModal.hidden = true;
    document.body.style.overflow = "";
    if (lastVisitFocus && typeof lastVisitFocus.focus === "function") {
      lastVisitFocus.focus();
    }
  }

  [openVisitHeaderBtn, openVisitCtaBtn].forEach(function (btn) {
    if (btn) btn.addEventListener("click", openVisitModal);
  });

  [closeVisitBtn, confirmVisitBtn].forEach(function (btn) {
    if (btn) btn.addEventListener("click", closeVisitModal);
  });

  if (visitModal) {
    visitModal.addEventListener("click", function (event) {
      if (event.target === visitModal) closeVisitModal();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (memberModal && !memberModal.hidden) closeMemberModal();
      if (visitModal && !visitModal.hidden) closeVisitModal();
      if (mobileDrawer && mobileDrawer.classList.contains("is-open")) setNavOpen(false);
    }
  });

  /* ------------------------------------------------------------------------
     Scroll Reveal & Initial Render
     ------------------------------------------------------------------------ */
  const revealNodes = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.08 }
    );
    revealNodes.forEach(function (node) {
      revealObserver.observe(node);
    });
  } else {
    revealNodes.forEach(function (node) {
      node.classList.add("is-visible");
    });
  }

  function getMelbourneDateParts(date) {
    try {
      const fmt = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Australia/Melbourne",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      });
      const parts = fmt.format(date).split("-");
      return {
        year: Number(parts[0]),
        month: Number(parts[1]),
        day: Number(parts[2])
      };
    } catch (e) {
      return {
        year: date.getFullYear(),
        month: date.getMonth() + 1,
        day: date.getDate()
      };
    }
  }

  function updateNextMeetingDates() {
    const p = getMelbourneDateParts(new Date());
    const utcToday = new Date(Date.UTC(p.year, p.month - 1, p.day));
    const dow = utcToday.getUTCDay();
    const daysSinceMonday = (dow + 6) % 7;
    const nextWed = new Date(utcToday.getTime() + (9 - daysSinceMonday) * 86400000);
    const monthsLong = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    const d = nextWed.getUTCDate();
    const m = nextWed.getUTCMonth();
    const y = nextWed.getUTCFullYear();
    const dd = d < 10 ? "0" + d : String(d);
    const mm = m + 1 < 10 ? "0" + (m + 1) : String(m + 1);
    const longText = "Wednesday, " + d + " " + monthsLong[m] + " " + y;
    const shortText = dd + "/" + mm + "/" + y;

    document.querySelectorAll(".js-next-meeting-long").forEach(function (el) {
      el.textContent = longText;
    });
    document.querySelectorAll(".js-next-meeting-short").forEach(function (el) {
      el.textContent = shortText;
    });

    const todayDd = p.day < 10 ? "0" + p.day : String(p.day);
    const todayMm = p.month < 10 ? "0" + p.month : String(p.month);
    const todayShort = todayDd + "/" + todayMm + "/" + p.year;
    document.querySelectorAll(".js-current-date-short").forEach(function (el) {
      el.textContent = todayShort;
    });
  }

  /* ------------------------------------------------------------------------
     Hero Mouse Spotlight Effect (Matches Homepage Hero)
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    const membersHero = document.querySelector(".members-hero");
    if (membersHero) {
      membersHero.addEventListener("mousemove", function (event) {
        const rect = membersHero.getBoundingClientRect();
        membersHero.style.setProperty("--sec-mx", event.clientX - rect.left + "px");
        membersHero.style.setProperty("--sec-my", event.clientY - rect.top + "px");
        membersHero.classList.add("is-mouse-active");
      });

      membersHero.addEventListener("mouseleave", function () {
        membersHero.classList.remove("is-mouse-active");
      });
    }
  }

  /* ------------------------------------------------------------------------
     Scroll-to-Top Button
     ------------------------------------------------------------------------ */
  const scrollTopBtn = document.getElementById("scroll-top-btn");

  function updateScrollTopButton() {
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle("is-visible", window.scrollY > 360);
    }
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
    document.documentElement.style.setProperty("--scroll-progress", progress.toFixed(4));
  }

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    });
  }
  window.addEventListener("scroll", updateScrollTopButton, { passive: true });
  updateScrollTopButton();

  updateNextMeetingDates();
  window.setInterval(updateNextMeetingDates, 60000);
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) updateNextMeetingDates();
  });
  renderMembers();

  // Open requested featured member profile modal when arriving via View Profile link
  try {
    const memberSlug = new URLSearchParams(window.location.search).get("member");
    if (memberSlug) {
      const tokens = memberSlug.toLowerCase().split("-").filter(Boolean);
      const matchIdx = MEMBERS.findIndex(function (m) {
        const lowerName = m.name.toLowerCase();
        return tokens.every(function (t) {
          return lowerName.indexOf(t) !== -1;
        });
      });
      if (matchIdx !== -1) {
        openMemberModal(matchIdx);
      }
    }
  } catch (e) {
    // Ignore malformed query strings
  }
})();
