(function () {
  const CONFIG = {
    companyName: "Aman Link Security Systems",
    companyColor: "#1a3a5c",
    companyColorLight: "#2a5a8c",
    whatsappNumber: "+97470007394",
    phoneNumber: "+97470007394",
    email: "info@aman.qa",
    welcomeMessage: "👋 Welcome! I'm Aman's AI assistant. Ask me about our CCTV solutions, MOI approval, pricing, or anything security-related.",
    botName: "Aman AI",
  }

  const RELATED = {
    services_overview: ["cctv", "moi", "access"],
    cctv: ["moi", "installation", "amc", "pricing"],
    moi: ["cctv", "amc", "installation"],
    installation: ["cctv", "moi", "network"],
    access: ["intercom", "automation", "pricing"],
    intercom: ["access", "cctv", "pricing"],
    network: ["cctv", "installation", "automation"],
    automation: ["access", "network", "cctv"],
    amc: ["cctv", "moi", "installation"],
    fire: ["cctv", "amc", "installation"],
    alarm: ["cctv", "access", "amc"],
    gate: ["access", "cctv", "installation"],
    anpr: ["cctv", "moi", "access"],
    thermal: ["cctv", "moi", "installation"],
    analytics: ["cctv", "access", "moi"],
    brands: ["cctv", "pricing", "moi"],
    warranty: ["amc", "support", "pricing"],
    pricing: ["cctv", "packages", "moi"],
    residential: ["cctv", "automation", "intercom"],
    commercial: ["cctv", "access", "moi"],
    nightvision: ["cctv", "brands", "pricing"],
    remote: ["cctv", "network", "automation"],
    storage: ["cctv", "moi", "network"],
    duration: ["cctv", "moi", "pricing"],
    survey: ["installation", "cctv", "moi"],
    support247: ["amc", "contact", "warranty"],
    aftersales: ["warranty", "amc", "support247"],
    delivery: ["pricing", "contact", "installation"],
    qatar: ["moi", "cctv", "installation"],
    payment: ["pricing", "packages", "delivery"],
    packages: ["pricing", "cctv", "automation"],
    about: ["cctv", "moi", "contact"],
    contact: ["about", "address", "support247"],
    upgrade: ["cctv", "installation", "pricing"],
    comparison: ["cctv", "brands", "pricing"],
  }

  const KB = {
    services: {
      cctv: {
        keywords: ["cctv", "camera", "surveillance", "security camera", "ip camera", "dome", "bullet", "ptz", "hd"],
        altKeywords: ["what cameras", "camera system", "security system", "video surveillance", "monitoring", "cctv system", "cctv camera"],
        answer: "📹 We provide comprehensive CCTV solutions — HD, IP, and analog. Top brands: Hikvision, Dahua, UNV, Tiandy.\n\n💵 From 300 QAR (indoor) to 1,500 QAR (PTZ). Dahua 4MP Smart Dual Light: 435 QAR. Hikvision 4MP ColorVu Bullet: 490 QAR.\n\n✅ Supply + installation + maintenance — full service." },
      moi: {
        keywords: ["moi", "approval", "ministry interior", "compliance", "ssd", "certificate", "legal", "law", "ministry"],
        altKeywords: ["moi approval", "moi compliant", "government approval", "security approval", "qatar law", "qatar regulation"],
        answer: "🛡️ MOI Approval is mandatory for all businesses in Qatar. We handle everything:\n\n1️⃣ Site survey → AutoCAD drawings\n2️⃣ SSD portal submission\n3️⃣ MOI-compliant installation (2MP min, 120-day RAID 5, 1hr UPS)\n4️⃣ Final inspection → Compliance Certificate\n\n⏱️ 2-4 weeks. We're MOI-approved. Free consultation!" },
      installation: {
        keywords: ["installation", "install", "setup", "deploy", "mount", "configure", "wiring"],
        altKeywords: ["who installs", "tech visit", "on site", "technician", "cable running", "fitting"],
        answer: "🔧 Professional installation across Qatar — residential, commercial, industrial. Certified technicians handle wiring, mounting, configuration.\n📍 Doha, Lusail, Pearl, Al Khor, Al Wakrah, Al Rayyan.\n✅ Free site survey included." },
      access: {
        keywords: ["access control", "door lock", "biometric", "card reader", "fingerprint", "face recognition", "turnstile", "speed gate", "parking barrier"],
        altKeywords: ["who can enter", "restrict access", "security door", "keyless", "smart lock", "electronic lock", "rfid"],
        answer: "🔑 Access control: biometric readers, card systems, smart locks, face recognition. Dahua face recognition from QAR 1,200. Speed gates, turnstiles, and parking barriers also available." },
      intercom: {
        keywords: ["intercom", "video doorbell", "doorbell", "entry phone", "gate intercom"],
        altKeywords: ["see who is at door", "visitor", "apartment entry", "gate communication"],
        answer: "📞 Video intercom & smart doorbells. Hikvision IP Video Intercom Kit — QAR 1,400. Smart Video Doorbell & Intercom — QAR 1,799." },
      network: {
        keywords: ["network", "wifi", "internet", "cabling", "structured cabling", "router", "switch", "access point"],
        altKeywords: ["wifi setup", "internet installation", "cable running", "ethernet", "lan", "network switch"],
        answer: "🌐 WiFi 6 routers (AX1800 QAR 590, AX3000 QAR 490), CAT6 cabling, Dahua switches (6-port QAR 350). Full structured cabling for any size project." },
      automation: {
        keywords: ["smart home", "home automation", "smart", "orvibo", "curtain", "lighting control", "automated"],
        altKeywords: ["smart house", "home control", "voice control", "automated home", "future home"],
        answer: "🏠 Smart home: lighting control, smart locks, automated curtains, energy management. Orvibo products including MixPad E All-in-One Gateway." },
      amc: {
        keywords: ["amc", "maintenance", "annual contract", "service contract", "support", "repair", "service agreement"],
        altKeywords: ["keep system running", "monthly maintenance", "system check", "preventive maintenance", "maintenance contract"],
        answer: "🔧 Annual Maintenance Contracts (AMC) for all security systems — CCTV, access control, intercom. Regular maintenance keeps MOI compliance + 24/7 support included." },
      metal: {
        keywords: ["metal detector", "walk through", "security inspection", "scanner"],
        altKeywords: ["security gate", "metal detection", "checkpoint"],
        answer: "🛂 Walk-through metal detectors for events, schools, government buildings, commercial facilities. Contact us for pricing." },
      fire: {
        keywords: ["fire alarm", "fire detection", "smoke detector", "fire system", "fire safety"],
        altKeywords: ["emergency alarm", "fire protection", "heat detector", "alarm system fire"],
        answer: "🔥 Fire alarm systems — smoke detectors, heat detectors, alarm panels, and full fire safety solutions for commercial and residential properties." },
      alarm: {
        keywords: ["burglar alarm", "intrusion detection", "security alarm", "siren", "motion sensor", "burglary"],
        altKeywords: ["break in", "intruder alarm", "security alert", "perimeter protection", "glass break"],
        answer: "🚨 Intrusion detection & burglar alarm systems — motion sensors, door/window sensors, sirens, and 24/7 monitoring options. Protect your property round the clock." },
      gate: {
        keywords: ["gate barrier", "parking barrier", "sliding gate", "boom barrier", "gate automation"],
        altKeywords: ["automatic gate", "gate opener", "parking gate", "vehicle barrier", "barrier gate"],
        answer: "🚧 Gate barriers, boom barriers, sliding gate automation, and parking management systems. Suitable for residential compounds, commercial parking, and government facilities." },
      anpr: {
        keywords: ["anpr", "license plate", "lpr", "number plate", "automatic number plate", "vehicle recognition"],
        altKeywords: ["car plate reader", "plate recognition", "vehicle identification", "auto plate"],
        answer: "🚗 ANPR/LPR cameras for automatic license plate recognition — vehicle entry logging, security checkpoints, parking management. Integrates with access control systems." },
      thermal: {
        keywords: ["thermal camera", "thermal", "temperature screening", "fever detection"],
        altKeywords: ["heat camera", "body temperature", "thermal screening", "fever camera"],
        answer: "🌡️ Thermal cameras for temperature screening, perimeter detection, and industrial monitoring. Fever detection cameras available for facility entrances." },
      analytics: {
        keywords: ["video analytics", "ai camera", "smart detection", "motion detection", "people counting", "intelligent"],
        altKeywords: ["smart camera", "ai detection", "automatic alert", "smart surveillance", "object detection"],
        answer: "🧠 AI-powered video analytics — people counting, object detection, line crossing, loitering detection, and automatic alerts. Turn your cameras into smart sensors." },
    },
    faq: {
      brands: {
        keywords: ["brands", "hikvision", "dahua", "unv", "tiandy", "ezviz", "axis", "bosch", "brand"],
        altKeywords: ["which brand", "what brand", "good brand", "brand recommend", "top brand"],
        answer: "🏷️ MOI-approved brands: Hikvision, Dahua, UNV, Tiandy, EZVIZ, Orvibo, TP-Link, and more. We help you choose the right hardware for your project and budget." },
      warranty: {
        keywords: ["warranty", "guarantee", "replacement", "defect"],
        altKeywords: ["what if breaks", "faulty", "repair coverage", "damage", "replace"],
        answer: "✅ Manufacturer warranty on all products + service guarantee on installation. Contact us for specific terms per product." },
      payment: {
        keywords: ["payment", "pay", "installment", "finance", "bank transfer", "cash"],
        altKeywords: ["how to pay", "payment method", "pay online", "payment option", "credit card"],
        answer: "💰 Payment: Cash, bank transfer, or card. Flexible installment plans available for larger projects. Contact us for a free quotation." },
      pricing: {
        keywords: ["price", "cost", "how much", "quote", "quotation", "rate", "charges"],
        altKeywords: ["pricing list", "price list", "budget", "cost estimate", "how expensive", "cheap", "affordable"],
        answer: "💰 Price examples:\n📹 Basic indoor camera — From 300 QAR\n🏠 CCTV Premium Package — 3,499 QAR\n🔑 Smart Door Lock Package — 1,399 QAR\n📞 Hikvision IP Intercom Kit — 1,400 QAR\n\nEvery project is different — contact us for a free tailored quotation!" },
      residential: {
        keywords: ["residential", "home", "villa", "house", "apartment", "compound"],
        altKeywords: ["for my home", "for my villa", "home security", "family", "residential building"],
        answer: "🏡 Yes! We serve residential clients across Qatar. Customized packages for villas, apartments, compounds. Free site survey included." },
      commercial: {
        keywords: ["commercial", "office", "business", "shop", "retail", "warehouse", "factory", "hotel", "school", "hospital"],
        altKeywords: ["for my office", "for business", "commercial property", "company", "facility"],
        answer: "🏢 We handle commercial projects of any scale: offices, retail, warehouses, hotels, schools, hospitals, government. MOI compliance guaranteed." },
      nightvision: {
        keywords: ["night vision", "night", "dark", "low light", "colorvu", "starlight", "infrared"],
        altKeywords: ["see at night", "darkness", "at night", "no light", "ir", "infrared camera"],
        answer: "🌙 Hikvision ColorVu (full color at night, 490 QAR), Dahua Starlight, IR night vision up to 100m. We help you pick the right camera for your lighting conditions." },
      remote: {
        keywords: ["remote viewing", "app", "mobile", "remote access", "smartphone", "ivms", "dmss"],
        altKeywords: ["view from phone", "watch from anywhere", "mobile access", "phone app", "check camera"],
        answer: "📱 View cameras from anywhere — Hikvision iVMS, Dahua DMSS, EZVIZ apps. Remote access via phone, tablet, or PC. We config it for you during installation." },
      storage: {
        keywords: ["storage", "nvr", "dvr", "hard drive", "hdd", "record", "recording"],
        altKeywords: ["how recorded", "saved footage", "backup", "store video", "video storage", "how long"],
        answer: "💾 NVR/DVR with HDD storage. Recording duration depends on HDD size, camera count, and resolution. Typical: 4 cameras x 2MP x 2TB = ~30 days. We recommend proper sizing for your needs." },
      duration: {
        keywords: ["how long", "retention", "footage", "old footage", "delete", "archive"],
        altKeywords: ["how many days", "keep recording", "recorded days", "storage duration"],
        answer: "⏱️ Retention depends on HDD size, camera count, and recording mode (continuous vs motion). MOI requires 120 days for businesses. We calculate exact requirements during site survey." },
      survey: {
        keywords: ["site survey", "free survey", "visit", "inspection"],
        altKeywords: ["come check", "site visit", "look at property", "assess", "evaluate"],
        answer: "✅ Free site survey included with every project. We visit your property, assess requirements, and provide a detailed quotation with no obligation." },
      support247: {
        keywords: ["24/7", "emergency", "urgent", "after hours", "night support"],
        altKeywords: ["help now", "immediate", "asap", "quick response", "problem now"],
        answer: "🕐 24/7 support and emergency response. Call us anytime at +974 7000 7394." },
      aftersales: {
        keywords: ["after sales", "post installation", "training", "user manual", "how to use"],
        altKeywords: ["after install", "learn system", "how operate", "system training", "setup help"],
        answer: "📖 After-sales support: system walkthrough, user training on apps and controls, and documentation. We don't just install — we make sure you're comfortable using it." },
      delivery: {
        keywords: ["delivery", "shipping", "collection", "lead time", "how long take"],
        altKeywords: ["when arrive", "delivery time", "stock available", "shipping cost"],
        answer: "🚚 Most products in stock. Delivery across Qatar within 24-48 hours. Installation scheduled at your convenience within 3-5 days of order." },
      qatar: {
        keywords: ["qatar", "doha", "weather", "sand", "dust", "heat", "temperature", "humid"],
        altKeywords: ["qatar climate", "outdoor in qatar", "desert", "hot weather", "summer"],
        answer: "🇶🇦 All our equipment is selected for Qatar's climate — cameras rated IP67 dust/water resistant, surge protection, heat-tolerant components. We know what works here." },
      upgrade: {
        keywords: ["upgrade", "existing", "old system", "replace", "migrate"],
        altKeywords: ["already have system", "improve current", "better cameras", "expand system", "add cameras"],
        answer: "🔄 We upgrade existing security systems — replace old cameras, add new ones, migrate from analog to IP, or expand coverage. Compatible with most existing cabling." },
      services_overview: {
        keywords: ["all services", "services", "your services", "what you do", "full service", "service list"],
        altKeywords: ["everything", "all you offer", "product range", "offerings"],
        answer: "🏢 We offer complete security solutions in Qatar:\n\n📹 CCTV & Surveillance\n🛡️ MOI Approval & Compliance\n🔑 Access Control Systems\n📞 Video Intercom & Doorbells\n🌐 Networking & Structured Cabling\n🏠 Smart Home Automation\n🔧 AMC & Maintenance\n🚧 Gate Barriers & Parking\n🔥 Fire Alarm Systems\n🚨 Intrusion Detection & Burglar Alarms\n🚗 ANPR / License Plate Recognition\n🌡️ Thermal & Temperature Screening\n🧠 AI Video Analytics\n\nWhich one interests you?" },
      comparison: {
        keywords: ["difference", "compare", "vs", "versus", "which is better", "better", "recommend"],
        altKeywords: ["best camera", "which one", "choose", "decision help", "suggestion"],
        answer: "🤔 Common comparisons:\n• Hikvision vs Dahua — both excellent; Hikvision ColorVu for night color, Dahua for AI features\n• IP vs Analog — IP is higher resolution, analog is more budget-friendly\n• Dome vs Bullet — dome for indoor, bullet for long-range outdoor\n\nTell me what you need and I'll recommend the right option!" },
      packages: {
        keywords: ["packages", "bundles", "deals", "offer", "promotion", "combo"],
        altKeywords: ["package deal", "special offer", "discount", "bundle", "complete set"],
        answer: "📦 Popular packages:\n🏠 CCTV Premium Package — 3,499 QAR (4 cameras + NVR + installation)\n🔑 Smart Door Lock Package — 1,399 QAR\n📞 Video Doorbell + Intercom — 1,799 QAR\n🌐 High-Speed Networking — 1,699 QAR\n\nContact us for current promotions!" },
      about: {
        keywords: ["about", "company", "experience", "history", "who are you", "about aman"],
        altKeywords: ["tell me about", "your company", "background", "years in business", "team"],
        answer: "🏢 Aman Link Security Systems — MOI-approved security provider in Qatar with 14+ years. Specializing in CCTV, access control, smart home automation, intercoms, networking, and security inspection. Serving residential, commercial, and industrial clients across Qatar." },
      contact: {
        keywords: ["contact", "reach", "call", "phone", "email"],
        altKeywords: ["get in touch", "talk to", "speak with", "message", "how to contact"],
        answer: `📞 ${CONFIG.phoneNumber}\n✉️ ${CONFIG.email}\n📍 Office: Midmac R/A, B.No.4, 1st floor, Office-05, 251 Al Amir St, Zone-39, Doha\n🛒 Showroom: 30, Al Khalidiya St, Doha\n🕐 24/7 Support` },
      address: {
        keywords: ["address", "location", "where", "showroom", "office"],
        altKeywords: ["find you", "visit", "direction", "map", "come to"],
        answer: "📍 Main Office: Midmac R/A, B.No.4, 1st floor, Office-05, 251 Al Amir St, Zone-39, Doha\n🛒 Showroom: 30, Al Khalidiya St, Doha\n\nCall us for directions!" },
    },
  }

  function matchAnswer(query, kb) {
    query = query.toLowerCase().trim()
    const tokens = query.split(/\s+/).filter(t => t.length > 2)
    const stopWords = ["the", "and", "for", "are", "but", "not", "you", "all", "can", "has", "was", "had", "her", "his", "its", "our", "out", "how", "why", "what", "when", "where", "who", "will", "your", "some", "any", "about", "want", "need", "know", "like", "just", "more", "also", "very", "well", "too"]

    let bestScore = 0
    let bestAnswer = null
    let bestKey = null

    for (const category of ["services", "faq"]) {
      for (const [key, entry] of Object.entries(kb[category])) {
        let score = 0
        for (const kw of entry.keywords) {
          const kwl = kw.toLowerCase()
          if (query.includes(kwl)) {
            score += kwl.split(/\s+/).length * 4
          }
        }
        if (entry.altKeywords) {
          for (const kw of entry.altKeywords) {
            if (query.includes(kw.toLowerCase())) {
              score += 2
            }
          }
        }
        for (const token of tokens) {
          if (stopWords.includes(token)) continue
          for (const kw of entry.keywords) {
            const kwl = kw.toLowerCase()
            if (kwl.includes(token) && token.length > 3) {
              score += 1
            }
            if (token.includes(kwl) && kwl.length > 3) {
              score += 1.5
            }
          }
        }
        if (score > bestScore) {
          bestScore = score
          bestAnswer = entry.answer
          bestKey = key
        }
      }
    }

    if (bestScore >= 3) {
      STATE.lastTopic = bestKey
      STATE.lastCategory = [bestKey]
      return bestAnswer
    }

    if (query.match(/^(hi+|hel+o|hey|good\s*(morning|afternoon|evening)|howdy)\b/)) {
      STATE.lastTopic = "about"
      return "👋 Hello! Welcome to Aman Link Security Systems. How can I help you today?"
    }
    if (query.includes("thank") || query.includes("thanks") || query.includes("appreciate") || query.match(/\b(thanks|thx)\b/)) {
      return "😊 You're welcome! Is there anything else I can help you with?"
    }
    if (query.includes("good") || query.includes("great") || query.includes("nice") || query.includes("perfect")) {
      return "👍 Great! Let me know if you have any questions about our products or services."
    }
    if (query.includes("bye") || query.includes("goodbye") || query.includes("see you")) {
      return "👋 Thank you for chatting! You can reach us anytime at +974 7000 7394 or visit our showroom. Have a great day!"
    }
    if (query.includes("what") && (query.includes("do") || query.includes("can"))) {
      return "🏢 We are Aman Link Security Systems, an MOI-approved security company in Qatar (14+ years). We provide:\n\n📹 CCTV & Surveillance\n🛡️ MOI Approval Services\n🔑 Access Control\n🏠 Smart Home Automation\n📞 Video Intercom\n🌐 Networking & Cabling\n🔧 AMC & Maintenance\n🚧 Gate Barriers\n🔥 Fire Alarm Systems\n🚨 Intrusion Detection\n\nWhat are you interested in?"
    }
    if (query.includes("how") && (query.includes("work") || query.includes("process") || query.includes("start"))) {
      return "📋 Our process is simple:\n1️⃣ Free site survey & consultation\n2️⃣ Custom design & quotation\n3️⃣ Installation by certified technicians\n4️⃣ System walkthrough & training\n5️⃣ Ongoing support & AMC\n\nReady to start? Request a free consultation!"
    }
    if (query.includes("discount") || query.includes("offer") || query.includes("promotion")) {
      return "🎉 We run seasonal promotions! Contact us for current offers. Typically: discounted installation with camera purchases, and package deals. Call +974 7000 7394 to ask about today's offers!"
    }

    return null
  }

  const STATE = { messages: [], leadCaptured: false, step: null, leadData: {}, lastTopic: null, lastCategory: [], askCount: 0 }

  const COLORS = {
    primary: CONFIG.companyColor,
    primaryLight: CONFIG.companyColorLight,
    primaryDark: "#0f2440",
    accent: "#e8a838",
    bg: "#ffffff",
    text: "#1a1a2e",
    textLight: "#5a5a7a",
    muted: "#888",
    border: "#e8e8f0",
    borderLight: "#f0f0f6",
    bubbleBg: "#f0f4fa",
    shadow: "rgba(0,0,0,0.12)",
    shadowHeavy: "rgba(0,0,0,0.22)",
    userBubble: CONFIG.companyColor,
    userBubbleText: "#fff",
    success: "#10b981",
    online: "#34d399",
    whatsapp: "#25D366",
    whatsappHover: "#20bd5a",
    gradientStart: CONFIG.companyColor,
    gradientEnd: CONFIG.companyColorLight,
  }

  const STYLES = `
#aman-chatbot-container { all: initial; font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif; }
#aman-chatbot-container *, #aman-chatbot-container *::before, #aman-chatbot-container *::after { box-sizing: border-box; }

.aman-cb-btn {
  position: fixed; bottom: 24px; right: 24px; width: 62px; height: 62px; border-radius: 50%;
  background: linear-gradient(135deg, ${COLORS.gradientStart}, ${COLORS.gradientEnd});
  color: #fff; border: none; cursor: pointer; z-index: 999999;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 6px 24px rgba(26,58,92,0.35);
  transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease;
}
.aman-cb-btn:hover { transform: scale(1.1); box-shadow: 0 8px 32px rgba(26,58,92,0.45); }
.aman-cb-btn:active { transform: scale(0.95); }
.aman-cb-btn svg { width: 26px; height: 26px; transition: transform 0.3s ease; }
.aman-cb-btn.aman-cb-open svg { transform: rotate(45deg); }
.aman-cb-btn::before {
  content: ''; position: absolute; inset: -4px; border-radius: 50%;
  animation: amanPulse 2s ease-out infinite;
}
@keyframes amanPulse {
  0% { box-shadow: 0 0 0 0 rgba(26,58,92,0.4); }
  70% { box-shadow: 0 0 0 14px rgba(26,58,92,0); }
  100% { box-shadow: 0 0 0 0 rgba(26,58,92,0); }
}
.aman-cb-btn.aman-cb-open::before { animation: none; display: none; }

.aman-cb-window {
  position: fixed; bottom: 100px; right: 24px; width: 390px; height: 620px; max-height: 85vh;
  background: ${COLORS.bg}; border-radius: 20px; z-index: 999998;
  display: none; flex-direction: column; overflow: hidden;
  box-shadow: 0 16px 60px ${COLORS.shadowHeavy}, 0 0 0 1px rgba(0,0,0,0.04);
  animation: amanSlideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes amanSlideUp { from { opacity: 0; transform: translateY(24px) scale(0.96); } to { opacity: 1; transform: translateY(0) scale(1); } }

.aman-cb-header {
  background: linear-gradient(135deg, ${COLORS.gradientStart}, ${COLORS.gradientEnd});
  color: #fff; padding: 18px 20px 16px; display: flex; align-items: center; gap: 13px;
  position: relative; flex-shrink: 0;
}
.aman-cb-header::after {
  content: ''; position: absolute; bottom: 0; left: 20px; right: 20px;
  height: 1px; background: rgba(255,255,255,0.08);
}
.aman-cb-avatar-wrap { position: relative; flex-shrink: 0; }
.aman-cb-avatar {
  width: 44px; height: 44px; border-radius: 50%;
  background: rgba(255,255,255,0.18); backdrop-filter: blur(4px);
  display: flex; align-items: center; justify-content: center; font-size: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.12);
}
.aman-cb-online-dot {
  position: absolute; bottom: 0; right: 0; width: 12px; height: 12px;
  border-radius: 50%; background: ${COLORS.online}; border: 2px solid ${COLORS.primary};
}
.aman-cb-header-text { flex: 1; min-width: 0; }
.aman-cb-header-text h3 { font-size: 15px; font-weight: 600; color: #fff; margin: 0 0 1px; letter-spacing: -0.01em; }
.aman-cb-header-text .aman-status { display: flex; align-items: center; gap: 5px; }
.aman-cb-header-text .aman-status span { display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: ${COLORS.online}; }
.aman-cb-header-text .aman-status p { font-size: 11px; color: rgba(255,255,255,0.75); margin: 0; }
.aman-cb-close {
  width: 32px; height: 32px; border-radius: 50%; background: rgba(255,255,255,0.1);
  border: none; color: #fff; cursor: pointer; font-size: 18px; line-height: 1;
  display: flex; align-items: center; justify-content: center;
  transition: background 0.2s; flex-shrink: 0;
}
.aman-cb-close:hover { background: rgba(255,255,255,0.2); }

.aman-cb-body {
  flex: 1; overflow-y: auto; padding: 18px 16px 14px; display: flex; flex-direction: column; gap: 8px;
  scroll-behavior: smooth; background: ${COLORS.bg};
}
.aman-cb-body::-webkit-scrollbar { width: 4px; }
.aman-cb-body::-webkit-scrollbar-track { background: transparent; }
.aman-cb-body::-webkit-scrollbar-thumb { background: #d0d0e0; border-radius: 4px; }
.aman-cb-body::-webkit-scrollbar-thumb:hover { background: #b0b0c8; }

.aman-cb-msg {
  max-width: 88%; padding: 11px 16px; border-radius: 16px; font-size: 14px; line-height: 1.55;
  word-wrap: break-word; animation: amanFadeIn 0.25s ease; position: relative;
}
@keyframes amanFadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
.aman-cb-msg.aman-cb-bot {
  align-self: flex-start; background: ${COLORS.bubbleBg}; color: ${COLORS.text};
  border-bottom-left-radius: 4px; box-shadow: 0 1px 2px rgba(0,0,0,0.04);
}
.aman-cb-msg.aman-cb-user {
  align-self: flex-end; background: ${COLORS.primary}; color: #fff;
  border-bottom-right-radius: 4px; box-shadow: 0 2px 8px rgba(26,58,92,0.2);
}
.aman-cb-msg.aman-cb-system {
  align-self: center; background: #fef3cd; color: #92400e; font-size: 12px;
  padding: 7px 14px; border-radius: 10px; max-width: 92%;
}

.aman-cb-quick-replies {
  display: flex; flex-wrap: wrap; gap: 6px; padding: 6px 0 2px;
  animation: amanFadeIn 0.3s ease;
}
.aman-cb-qr-btn {
  background: #fff; border: 1.5px solid ${COLORS.primary}; color: ${COLORS.primary};
  padding: 7px 16px; border-radius: 20px; font-size: 12.5px; cursor: pointer;
  transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1); font-weight: 500;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
}
.aman-cb-qr-btn:hover { background: ${COLORS.primary}; color: #fff; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(26,58,92,0.25); }
.aman-cb-qr-btn:active { transform: translateY(0); }

.aman-cb-footer {
  padding: 12px 16px 14px; border-top: 1px solid ${COLORS.borderLight}; display: flex; gap: 8px;
  background: ${COLORS.bg}; flex-shrink: 0;
}
.aman-cb-input {
  flex: 1; border: 1.5px solid ${COLORS.border}; border-radius: 24px; padding: 10px 16px;
  font-size: 13.5px; outline: none; font-family: inherit;
  transition: border-color 0.2s, box-shadow 0.2s; background: #f8f9fc;
}
.aman-cb-input:focus { border-color: ${COLORS.primary}; box-shadow: 0 0 0 3px rgba(26,58,92,0.1); background: #fff; }
.aman-cb-input::placeholder { color: #b0b0c8; }
.aman-cb-send {
  width: 42px; height: 42px; border-radius: 50%;
  background: linear-gradient(135deg, ${COLORS.gradientStart}, ${COLORS.gradientEnd});
  color: #fff; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 2px 8px rgba(26,58,92,0.25);
}
.aman-cb-send:hover { transform: scale(1.08); box-shadow: 0 4px 14px rgba(26,58,92,0.35); }
.aman-cb-send:active { transform: scale(0.95); }
.aman-cb-send svg { width: 17px; height: 17px; }

.aman-cb-form {
  display: flex; flex-direction: column; gap: 10px; padding: 6px 0;
  animation: amanFadeIn 0.3s ease;
}
.aman-cb-form label { font-size: 12px; font-weight: 600; color: ${COLORS.textLight}; margin-bottom: -4px; }
.aman-cb-form input, .aman-cb-form select, .aman-cb-form textarea {
  width: 100%; padding: 11px 14px; border: 1.5px solid ${COLORS.border}; border-radius: 12px;
  font-size: 13px; outline: none; font-family: inherit;
  transition: border-color 0.2s, box-shadow 0.2s; background: #fafbfe; color: ${COLORS.text};
}
.aman-cb-form input:focus, .aman-cb-form select:focus, .aman-cb-form textarea:focus {
  border-color: ${COLORS.primary}; box-shadow: 0 0 0 3px rgba(26,58,92,0.08); background: #fff;
}
.aman-cb-form textarea { resize: vertical; min-height: 52px; }
.aman-cb-form button {
  background: linear-gradient(135deg, ${COLORS.gradientStart}, ${COLORS.gradientEnd});
  color: #fff; border: none; padding: 12px; border-radius: 12px; font-size: 14px; font-weight: 600;
  cursor: pointer; transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 3px 12px rgba(26,58,92,0.25); margin-top: 4px;
}
.aman-cb-form button:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(26,58,92,0.35); }
.aman-cb-form button:active { transform: translateY(0); }
.aman-cb-form .aman-required { color: #ef4444; }

.aman-cb-whatsapp-btn {
  display: flex; align-items: center; justify-content: center; gap: 8px;
  background: ${COLORS.whatsapp}; color: #fff; padding: 11px 16px; border-radius: 12px;
  text-decoration: none; font-size: 13px; font-weight: 600; margin-top: 6px;
  transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 3px 12px rgba(37,211,102,0.3);
}
.aman-cb-whatsapp-btn:hover { background: ${COLORS.whatsappHover}; transform: translateY(-1px); box-shadow: 0 6px 20px rgba(37,211,102,0.4); }

.aman-cb-loading {
  display: flex; gap: 5px; padding: 12px 16px; align-items: center;
  align-self: flex-start; background: ${COLORS.bubbleBg};
  border-radius: 16px; border-bottom-left-radius: 4px;
}
.aman-cb-loading span {
  width: 7px; height: 7px; border-radius: 50%; background: ${COLORS.primary};
  animation: amanBounce 1.2s infinite;
}
.aman-cb-loading span:nth-child(2) { animation-delay: 0.2s; }
.aman-cb-loading span:nth-child(3) { animation-delay: 0.4s; }
@keyframes amanBounce { 0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; } 40% { transform: scale(1); opacity: 1; } }

.aman-cb-timestamp { font-size: 10px; color: ${COLORS.muted}; padding: 4px 0 2px; text-align: center; }

@media (max-width: 480px) {
  .aman-cb-window { right: 0; bottom: 0; width: 100%; height: 100%; max-height: none; border-radius: 0; }
  .aman-cb-btn { bottom: 18px; right: 18px; width: 56px; height: 56px; }
}
`

  function injectStyles() {
    const el = document.createElement("style")
    el.textContent = STYLES
    document.head.appendChild(el)
  }

  function createWidget() {
    const container = document.createElement("div")
    container.id = "aman-chatbot-container"
    container.innerHTML = `
      <button class="aman-cb-btn" id="amanCbBtn">
        <svg id="amanChatIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
      </button>
      <div class="aman-cb-window" id="amanCbWindow">
        <div class="aman-cb-header">
          <div class="aman-cb-avatar-wrap">
            <div class="aman-cb-avatar">🛡️</div>
            <div class="aman-cb-online-dot"></div>
          </div>
          <div class="aman-cb-header-text">
            <h3>${CONFIG.botName}</h3>
            <div class="aman-status">
              <span></span>
              <p>Online — Usually replies in minutes</p>
            </div>
          </div>
          <button class="aman-cb-close" id="amanCbClose">✕</button>
        </div>
        <div class="aman-cb-body" id="amanCbBody"></div>
        <div class="aman-cb-footer" id="amanCbFooter">
          <input class="aman-cb-input" id="amanCbInput" placeholder="Type your question..." />
          <button class="aman-cb-send" id="amanCbSend">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
          </button>
        </div>
      </div>
    `
    document.body.appendChild(container)
    return {
      btn: document.getElementById("amanCbBtn"),
      window: document.getElementById("amanCbWindow"),
      body: document.getElementById("amanCbBody"),
      input: document.getElementById("amanCbInput"),
      send: document.getElementById("amanCbSend"),
      close: document.getElementById("amanCbClose"),
      chatIcon: document.getElementById("amanChatIcon"),
    }
  }

  function scrollToBottom(body) {
    requestAnimationFrame(() => { body.scrollTop = body.scrollHeight })
  }

  function addMessage(body, type, text) {
    const el = document.createElement("div")
    el.className = `aman-cb-msg aman-cb-${type}`
    el.textContent = text
    body.appendChild(el)
    scrollToBottom(body)
  }

  function addQuickReplies(body, replies) {
    const wrapper = document.createElement("div")
    wrapper.className = "aman-cb-quick-replies"
    replies.forEach(text => {
      const btn = document.createElement("button")
      btn.className = "aman-cb-qr-btn"
      btn.textContent = text
      btn.onclick = () => handleUserMessage(body, text)
      wrapper.appendChild(btn)
    })
    body.appendChild(wrapper)
    scrollToBottom(body)
  }

  function showLoading(body) {
    const el = document.createElement("div")
    el.className = "aman-cb-loading"
    el.id = "amanLoading"
    el.innerHTML = "<span></span><span></span><span></span>"
    body.appendChild(el)
    scrollToBottom(body)
    return el
  }

  function removeLoading(body) {
    const el = body.querySelector("#amanLoading")
    if (el) el.remove()
  }

  function showLeadForm(body) {
    const form = document.createElement("div")
    form.className = "aman-cb-form"
    form.innerHTML = `
      <label>Full name <span class="aman-required">*</span></label>
      <input type="text" id="lfName" placeholder="e.g. Ahmed Al Thani" required />
      <label>Phone (WhatsApp) <span class="aman-required">*</span></label>
      <input type="tel" id="lfPhone" placeholder="+974 5555 XXXX" required />
      <label>Email</label>
      <input type="email" id="lfEmail" placeholder="email@example.com" />
      <label>Service needed</label>
      <select id="lfService">
        <option value="">Select service needed</option>
        <option>CCTV / Surveillance</option>
        <option>MOI Approval</option>
        <option>Access Control</option>
        <option>Smart Home Automation</option>
        <option>Intercom / Doorbell</option>
        <option>Networking</option>
        <option>AMC / Maintenance</option>
        <option>Other</option>
      </select>
      <label>Property type</label>
      <select id="lfProperty">
        <option value="">Property type</option>
        <option>Villa / Residential</option>
        <option>Apartment / Building</option>
        <option>Commercial Office</option>
        <option>Retail / Shop</option>
        <option>Warehouse / Industrial</option>
        <option>Government / Institution</option>
        <option>Other</option>
      </select>
      <label>Project details <span style="color:${COLORS.muted};font-weight:400;">(optional)</span></label>
      <textarea id="lfMessage" placeholder="Tell us about your project..." rows="2"></textarea>
      <button id="lfSubmit">Request Free Consultation</button>
      <a class="aman-cb-whatsapp-btn" href="https://wa.me/${CONFIG.whatsappNumber}" target="_blank">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        Chat on WhatsApp
      </a>
    `
    body.appendChild(form)
    scrollToBottom(body)

    document.getElementById("lfSubmit").onclick = function () {
      const name = document.getElementById("lfName").value.trim()
      const phone = document.getElementById("lfPhone").value.trim()
      if (!name || !phone) {
        addMessage(body, "system", "Please fill in your name and phone number.")
        return
      }
      const leadData = {
        name, phone,
        email: document.getElementById("lfEmail").value.trim(),
        service: document.getElementById("lfService").value,
        property: document.getElementById("lfProperty").value,
        message: document.getElementById("lfMessage").value.trim(),
        source: "chatbot",
        page: window.location.href,
      }
      STATE.leadCaptured = true
      STATE.leadData = leadData
      form.remove()

      fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadData),
      }).catch(() => {}) // silent fail

      addMessage(body, "bot", `Thank you, ${name}! Our team will contact you within 12 hours on WhatsApp at ${phone}. 🎯`)
      addMessage(body, "bot", "In the meantime, feel free to ask me anything else about our services!")
      addQuickReplies(body, ["Show me packages", "Tell me about MOI", "Contact support", "No thanks"])
    }
  }

  function getRelatedReplies(topic) {
    const related = RELATED[topic]
    if (!related) return ["Request free quote", "Chat on WhatsApp", "Ask another question"]
    const map = {
      cctv: "📹 More about CCTV",
      moi: "🛡️ MOI details",
      installation: "🔧 Installation process",
      access: "🔑 Access control",
      intercom: "📞 Intercom options",
      network: "🌐 Networking",
      automation: "🏠 Smart home",
      amc: "🔧 AMC plans",
      fire: "🔥 Fire alarms",
      alarm: "🚨 Intrusion alarms",
      gate: "🚧 Gate barriers",
      anpr: "🚗 ANPR systems",
      thermal: "🌡️ Thermal cameras",
      analytics: "🧠 Video analytics",
      brands: "🏷️ Brands we carry",
      warranty: "✅ Warranty info",
      pricing: "💰 Pricing details",
      residential: "🏡 Residential",
      commercial: "🏢 Commercial",
      nightvision: "🌙 Night vision",
      remote: "📱 Remote viewing",
      storage: "💾 Recording storage",
      duration: "⏱️ Recording duration",
      survey: "✅ Free site survey",
      support247: "🕐 24/7 support",
      aftersales: "📖 After-sales",
      delivery: "🚚 Delivery",
      qatar: "🇶🇦 Qatar climate",
      upgrade: "🔄 Upgrades",
      comparison: "🤔 Compare options",
      packages: "📦 Packages",
      about: "🏢 About us",
      contact: "📞 Contact info",
      address: "📍 Our address",
      services_overview: "📹 CCTV",
    }
    const replies = []
    for (const r of related.slice(0, 3)) {
      if (map[r]) replies.push(map[r])
    }
    if (replies.length < 3) {
      const extras = ["📞 Request free quote", "💬 Chat on WhatsApp"]
      for (const e of extras) {
        if (replies.length < 3) replies.push(e)
      }
    }
    return replies
  }

  function handleUserMessage(body, text) {
    if (!text.trim()) return
    addMessage(body, "user", text)
    const loading = showLoading(body)
    STATE.askCount++

    const lower = text.toLowerCase()

    setTimeout(() => {
      removeLoading(body)

      if (lower.match(/\b(quote|consultation|contact me|call me|i need help|site survey|free estimate|request.*call|get.*touch)\b/)) {
        if (STATE.leadCaptured) {
          addMessage(body, "bot", "We already have your details! Our team will contact you soon. Anything else?")
          return
        }
        addMessage(body, "bot", "Absolutely! Let me get your details and someone will reach out.")
        showLeadForm(body)
        return
      }

      if (lower.match(/\b(yes|yeah|sure|ok|okay|go ahead|please)\b/) && !STATE.lastTopic && STATE.messages.length <= 2) {
        addMessage(body, "bot", "Awesome! What would you like to know about?")
        addQuickReplies(body, [
          "💼 MOI approval process",
          "📹 CCTV camera prices",
          "📞 Request free quote",
          "🛡️ All services",
        ])
        return
      }

      const match = matchAnswer(text, KB)
      if (match) {
        addMessage(body, "bot", match)
        const replies = getRelatedReplies(STATE.lastTopic)
        if (replies.length > 0) {
          setTimeout(() => addQuickReplies(body, replies), 300)
        }
      } else {
        if (STATE.askCount <= 1) {
          addMessage(body, "bot", "I'm here to help with security systems in Qatar! Try asking about CCTV, MOI approval, pricing, or anything security-related.")
          addQuickReplies(body, [
            "💼 MOI approval process",
            "📹 CCTV camera prices",
            "📞 Request free quote",
            "🛡️ All services",
          ])
        } else {
          addMessage(body, "bot", "That's a bit outside my knowledge. Let me connect you with a real person!")
          if (!STATE.leadCaptured) {
            addMessage(body, "bot", "Want to leave your details for a free consultation?")
            addQuickReplies(body, ["Yes, contact me", "💬 Chat on WhatsApp", "Ask something else"])
          } else {
            addQuickReplies(body, ["📦 Show me packages", "🛡️ Tell me about MOI", "💬 Chat on WhatsApp"])
          }
        }
      }
    }, 400 + Math.random() * 500)
  }

  function init() {
    injectStyles()
    const el = createWidget()
    let isOpen = false

    function toggleOpen() {
      isOpen = !isOpen
      el.window.style.display = isOpen ? "flex" : "none"
      el.btn.classList.toggle("aman-cb-open", isOpen)
      if (isOpen && STATE.messages.length === 0) {
        STATE.messages.push("init")
        setTimeout(() => {
          addMessage(el.body, "bot", CONFIG.welcomeMessage)
          setTimeout(() => {
            addMessage(el.body, "bot", "What can I help you with?")
            addQuickReplies(el.body, [
              "💼 MOI approval process",
              "📹 CCTV camera prices",
              "📞 Request free quote",
              "🛡️ All services",
            ])
          }, 400)
        }, 400)
      }
    }

    el.btn.onclick = toggleOpen
    el.close.onclick = toggleOpen

    el.send.onclick = () => {
      const text = el.input.value.trim()
      if (text) {
        el.input.value = ""
        handleUserMessage(el.body, text)
      }
    }
    el.input.addEventListener("keydown", e => {
      if (e.key === "Enter") {
        el.send.click()
      }
    })
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init)
  } else {
    init()
  }
})()
