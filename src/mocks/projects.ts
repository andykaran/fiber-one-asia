export interface ProjectFeature {
  icon: string;
  title: string;
  description: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectGalleryImage {
  id: number;
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectDetail {
  id: number;
  slug: string;
  title: string;
  location: string;
  client: string;
  sector: string;
  completionDate: string;
  heroDescription: string;
  heroImageUrl: string;
  overview: string;
  challenge: string;
  solution: string;
  overviewImageUrl: string;
  features: ProjectFeature[];
  metrics: ProjectMetric[];
  technologies: string[];
  results: { title: string; description: string }[];
  ctaText: string;
  galleryImages: ProjectGalleryImage[];
}

const projects: ProjectDetail[] = [
  {
    id: 1,
    slug: "trading-floor-video-wall",
    title: "Trading Floor Video Wall",
    location: "Marina Bay Financial Centre, Singapore",
    client: "Global Investment Bank",
    sector: "Financial Services",
    completionDate: "Q3 2025",
    heroDescription: "A 12-metre curved LED video wall powered by AI-driven content orchestration, delivering real-time market data, risk analytics, and global news streams to 280 traders across a 2,400 sqm trading floor.",
    heroImageUrl: "https://readdy.ai/api/search-image?query=Professional%20photograph%20of%20a%20massive%20curved%20LED%20video%20wall%20displaying%20real-time%20financial%20market%20data%20with%20multiple%20colorful%20charts%20candlestick%20graphs%20and%20news%20tickers%20on%20a%20modern%20trading%20floor%20with%20rows%20of%20trader%20desks%20and%20ergonomic%20chairs%20in%20a%20premium%20corporate%20environment%20with%20glass%20walls%20and%20architectural%20lighting&width=1600&height=700&seq=300&orientation=landscape",
    overview: "The client — a top-tier global investment bank — required a mission-critical display solution for their flagship Asia-Pacific trading floor at Marina Bay Financial Centre. The brief was straightforward but demanding: a single seamless video wall spanning 12 metres in width and 3 metres in height, capable of rendering over 64 simultaneous data feeds with zero latency and five-nines availability. The wall had to serve as the primary situational awareness tool for 280 traders operating across equities, fixed income, FX, and commodities desks.",
    challenge: "The biggest challenge was stitching together 72 individual LED panels into a perfectly seamless 12m x 3m curved surface with zero visible bezel gaps, while maintaining colour calibration across all panels at under 1.5 Delta E. On the software side, the system had to ingest and render 64+ real-time data feeds — Bloomberg, Reuters, internal risk engines, and market data APIs — with under 100ms latency. Redundancy was also critical: the bank required hot-swappable power supplies, dual controllers with automatic failover, and a dedicated fibre backbone to ensure zero downtime during trading hours.",
    solution: "We designed a bespoke curved aluminium subframe precision-machined to 0.1mm tolerances, allowing each LED panel to lock into place with perfect alignment. Our proprietary AI Content Orchestrator — built on the Chope AI engine — intelligently allocates screen real estate based on market conditions: during high-volatility events, risk dashboards automatically expand while secondary feeds contract. The system runs on dual redundant NovaStar H9 controllers with automatic sub-100ms failover, powered by a dedicated 40Gbps fibre backbone with UPS-backed dual power feeds.",
    overviewImageUrl: "https://readdy.ai/api/search-image?query=Detailed%20close-up%20photograph%20of%20a%20high-tech%20curved%20LED%20video%20wall%20installation%20process%20with%20precision%20aluminium%20mounting%20frame%20and%20individual%20LED%20panels%20being%20aligned%20by%20technicians%20in%20a%20modern%20corporate%20office%20interior%20with%20clean%20minimalist%20design%20and%20natural%20daylight&width=800&height=600&seq=301&orientation=landscape",
    features: [
      { icon: "ri-dashboard-3-line", title: "AI Content Orchestrator", description: "Chope AI dynamically allocates display real estate based on market volatility — expanding risk dashboards during high-VIX events and compacting secondary feeds automatically." },
      { icon: "ri-stack-line", title: "Seamless 72-Panel Array", description: "72 individual LED panels fused into a single seamless 12m x 3m curved canvas with sub-1.5 Delta E colour calibration across the entire surface, calibrated twice daily via automated spectral sensors." },
      { icon: "ri-database-2-line", title: "64+ Real-Time Data Feeds", description: "Simultaneous ingestion of Bloomberg Terminal, Reuters Eikon, internal risk engines, FX spot rates, and commodities futures — all rendered with under 100ms end-to-end latency on the wall." },
      { icon: "ri-shield-check-line", title: "Five-Nines Redundancy", description: "Dual redundant NovaStar H9 controllers, hot-swappable power supply units, and automatic sub-100ms failover via dedicated 40Gbps fibre backbone with UPS-backed dual power feeds." },
      { icon: "ri-eye-line", title: "Audience Analytics Engine", description: "Computer vision cameras anonymously track trader gaze patterns to optimise content placement — critical data gets positioned in high-attention zones identified by heatmap analysis." },
      { icon: "ri-sun-line", title: "Adaptive Ambient Lighting", description: "AI-controlled lighting automatically adjusts colour temperature from 6500K during trading hours to 3500K post-market, synced with the video wall brightness to reduce eye strain across 12-hour shifts." },
    ],
    metrics: [
      { value: "280", label: "Traders Served" },
      { value: "12m", label: "Wall Width" },
      { value: "<100ms", label: "Data Latency" },
      { value: "99.999%", label: "Uptime SLA" },
    ],
    technologies: ["NovaStar H9 Controllers", "Chope AI Orchestrator", "Bloomberg API", "Reuters Eikon API", "40Gbps Fibre Backbone", "LED COB Fine-Pitch Panels", "UPS Dual Feed Power", "Spectral Calibration Sensors"],
    results: [
      { title: "Zero Unplanned Downtime", description: "Since go-live in Q3 2025, the system has maintained 99.999% availability across all trading hours — zero unplanned outages, zero missed market events, and zero trader complaints about display performance." },
      { title: "37% Faster Decision-Making", description: "Post-deployment analytics showed traders accessing critical market data 37% faster compared to the previous multi-screen setup, driven by the AI orchestrator's intelligent content placement optimised through gaze heatmap analysis." },
      { title: "28% Energy Reduction", description: "The adaptive ambient lighting system — which dims non-critical zones and shifts to warmer tones post-market — combined with panel-level power optimisation delivered a 28% reduction in floor-wide energy consumption." },
      { title: "Full Compliance Passed", description: "MAS TRM compliance achieved on first audit with zero findings, including stress-tested failover scenarios demonstrating sub-100ms controller cutover with no frame loss or visual artefacts visible to traders." },
    ],
    ctaText: "Ready to Transform Your Trading Floor?",
    galleryImages: [
      { id: 1, src: "https://readdy.ai/api/search-image?query=Professional%20photograph%20of%20a%20massive%20curved%20LED%20video%20wall%20displaying%20real-time%20stock%20market%20data%20with%20colorful%20charts%20and%20financial%20tickers%20on%20a%20modern%20trading%20floor%20with%20rows%20of%20busy%20trader%20desks%20and%20ergonomic%20chairs%20in%20a%20premium%20corporate%20banking%20environment%20with%20floor-to-ceiling%20glass%20windows%20overlooking%20Singapore%20skyline&width=1200&height=800&seq=350&orientation=landscape", alt: "Completed trading floor video wall in operation during market hours", caption: "Live trading floor during active market session" },
      { id: 2, src: "https://readdy.ai/api/search-image?query=Close-up%20detailed%20photograph%20of%20LED%20video%20wall%20panel%20installation%20process%20showing%20a%20technician%20carefully%20aligning%20individual%20LED%20panels%20on%20a%20precision%20aluminium%20mounting%20frame%20inside%20a%20corporate%20office%20with%20tools%20and%20equipment%20visible%20on%20a%20clean%20modern%20floor&width=1200&height=800&seq=351&orientation=landscape", alt: "Technician aligning LED panels during installation", caption: "Precision panel alignment during installation phase" },
      { id: 3, src: "https://readdy.ai/api/search-image?query=Photograph%20of%20the%20back%20side%20of%20a%20large%20curved%20video%20wall%20showing%20the%20modular%20aluminium%20subframe%20structure%20with%20neatly%20organised%20power%20cables%20ethernet%20connections%20and%20dual%20redundant%20controller%20units%20mounted%20in%20a%20clean%20server%20rack%20in%20a%20utility%20corridor%20behind%20the%20display%20surface&width=1200&height=800&seq=352&orientation=landscape", alt: "Rear view of video wall mounting frame and cabling infrastructure", caption: "Custom aluminium subframe and redundant cabling backbone" },
      { id: 4, src: "https://readdy.ai/api/search-image?query=Close-up%20photograph%20of%20a%20glowing%20LED%20panel%20surface%20showing%20the%20microscopic%20individual%20LED%20pixels%20with%20perfect%20colour%20uniformity%20across%20panel%20seams%20on%20a%20high-end%20fine-pitch%20LED%20video%20wall%20in%20a%20professional%20AV%20installation%20with%20no%20visible%20gaps%20between%20modules&width=1200&height=800&seq=353&orientation=landscape", alt: "Close-up of seamless LED panel joints showing colour calibration quality", caption: "Sub-1.5 Delta E colour calibration across all 72 panels" },
      { id: 5, src: "https://readdy.ai/api/search-image?query=Professional%20photograph%20of%20a%20modern%20network%20operations%20control%20room%20with%20multiple%20monitoring%20screens%20showing%20real-time%20video%20wall%20system%20health%20dashboards%20performance%20metrics%20and%20power%20redundancy%20status%20displays%20in%20a%20dimly%20lit%20technical%20facility%20with%20server%20racks%20in%20the%20background&width=1200&height=800&seq=354&orientation=landscape", alt: "Control room monitoring screens showing system health dashboards", caption: "24/7 monitoring with dual redundant NovaStar H9 controllers" },
      { id: 6, src: "https://readdy.ai/api/search-image?query=Wide%20angle%20photograph%20of%20a%20modern%20trading%20floor%20interior%20at%20dusk%20with%20the%20curved%20LED%20video%20wall%20glowing%20warmly%20showing%20financial%20data%20while%20the%20ambient%20intelligent%20ceiling%20lighting%20transitions%20to%20warmer%20evening%20tones%20creating%20a%20sophisticated%20professional%20atmosphere%20with%20empty%20trader%20desks%20after%20market%20close&width=1200&height=800&seq=355&orientation=landscape", alt: "Trading floor with adaptive ambient lighting in evening mode", caption: "Adaptive ambient lighting transitions to 3500K post-market" },
    ],
  },
  {
    id: 2,
    slug: "hospital-command-centre",
    title: "Hospital Command Centre",
    location: "National University Hospital, Singapore",
    client: "National University Health System",
    sector: "Healthcare",
    completionDate: "Q2 2025",
    heroDescription: "A 24/7 AI-enhanced hospital operations hub integrating patient flow, bed management, emergency department status, and predictive alerting across a 1,200-bed tertiary hospital — reducing average patient wait times by 41%.",
    heroImageUrl: "https://readdy.ai/api/search-image?query=Professional%20photograph%20of%20a%20modern%20hospital%20command%20center%20with%20multiple%20large%20display%20screens%20showing%20real-time%20patient%20flow%20dashboards%20bed%20occupancy%20maps%20and%20emergency%20department%20status%20indicators%20in%20a%20dimly%20lit%20professional%20operations%20room%20with%20healthcare%20staff%20at%20monitoring%20workstations&width=1600&height=700&seq=302&orientation=landscape",
    overview: "National University Hospital — Singapore's largest tertiary hospital with 1,200 beds — needed a unified command centre to replace their fragmented legacy operations. Disparate systems for bed management, patient flow, emergency department tracking, and facilities monitoring meant critical decisions were made on stale data. Our brief was to build a single-pane-of-glass operations hub that aggregates 14 data sources into one intelligent interface, with predictive AI that surfaces issues before they escalate into crises.",
    challenge: "The hospital runs 14 separate IT systems from five different vendors — Epic EHR, a legacy bed management system, a proprietary patient transport tracker, and various IoT sensor networks — none of which natively spoke to each other. The command centre needed to ingest and normalise all 14 data streams in real time. On the hardware side, the main video wall (8m x 2.5m) had to be installed in a live hospital environment with zero disruption to ongoing operations, adhering to strict infection control protocols throughout the 8-week deployment.",
    solution: "We built a custom middleware layer — the NUHS Data Fabric — that normalises all 14 data sources into a unified JSON stream consumed by our AI analytics engine. The 8m x 2.5m main video wall is flanked by four 55-inch auxiliary displays, all driven by a redundant controller architecture. The Chope AI predictive engine continuously analyses patient inflow patterns, bed turnover rates, and ED waiting times to forecast bottlenecks up to 4 hours in advance, triggering automated alerts to department heads via the hospital's communication platform.",
    overviewImageUrl: "https://readdy.ai/api/search-image?query=Wide%20angle%20photograph%20of%20a%20high-tech%20hospital%20command%20centre%20interior%20with%20a%20large%20video%20wall%20showing%20patient%20flow%20analytics%20and%20bed%20availability%20dashboards%20with%20healthcare%20operations%20staff%20seated%20at%20ergonomic%20monitoring%20consoles%20in%20a%20modern%20clinical%20environment&width=800&height=600&seq=303&orientation=landscape",
    features: [
      { icon: "ri-hospital-line", title: "Real-Time Bed Management", description: "Live occupancy dashboard across all 1,200 beds — including ICU, high-dependency, isolation, and general wards — with colour-coded status and automated discharge-to-admit turnaround time tracking with AI-optimised bed assignment suggestions." },
      { icon: "ri-alarm-warning-line", title: "Predictive Alerting Engine", description: "Chope AI analyses historical admission patterns, seasonal illness trends, and real-time ED inflow to forecast bottlenecks up to 4 hours in advance — triggering tiered alerts to nursing supervisors, bed managers, and department heads." },
      { icon: "ri-heart-pulse-line", title: "ED Throughput Monitoring", description: "End-to-end patient journey tracking from triage to disposition with AI-predicted wait times, automated escalation when KPIs breach thresholds, and real-time ambulance diversion status displayed on external feeds." },
      { icon: "ri-building-line", title: "Facilities Integration", description: "IoT sensor data from HVAC, medical gas, fire safety, and lift systems aggregated into a unified facility health dashboard — the AI cross-references equipment status with clinical impact to prioritise engineering responses." },
      { icon: "ri-user-voice-line", title: "Multi-Agency Interop", description: "Secure API gateways to MOH, SCDF, and neighbouring hospitals for coordinated surge capacity management during mass casualty incidents — supporting real-time bed availability sharing and patient diversion coordination." },
      { icon: "ri-file-chart-line", title: "Automated Compliance Reporting", description: "Automated generation of MOH-mandated KPIs including bed occupancy rates, ED wait times, discharge efficiency, and infection control metrics — with scheduled exports to regulatory dashboards and board-level summary views." },
    ],
    metrics: [
      { value: "41%", label: "Reduction in Wait Times" },
      { value: "1,200", label: "Beds Monitored" },
      { value: "14", label: "Systems Integrated" },
      { value: "4 hrs", label: "Predictive Window" },
    ],
    technologies: ["Chope AI Predictive Engine", "Epic EHR Integration", "NUHS Data Fabric", "IoT Sensor Network", "NovaStar Video Wall", "Redundant Controller Array", "MOH API Gateway", "SCDF Interop Protocol"],
    results: [
      { title: "41% Reduction in Patient Wait Times", description: "Average ED-to-ward admission time dropped from 3.2 hours to 1.9 hours within the first quarter post-deployment — driven by the AI's ability to predict bed availability and pre-assign cleaning crews before discharge completion." },
      { title: "Zero Critical Bed Shortages", description: "The predictive engine's 4-hour forecast window enabled proactive bed management that eliminated all critical shortage events across ICU and high-dependency units — a first in the hospital's operating history." },
      { title: "63% Fewer Escalation Calls", description: "Automated tiered alerts replaced the previous manual phone-tree system, reducing inter-department escalation calls by 63% and allowing nursing supervisors to focus on patient care rather than logistics coordination." },
      { title: "MOH Audit Passed with Commendation", description: "The command centre's automated compliance reporting satisfied all 47 MOH audit criteria on first inspection — the hospital received a commendation for operational excellence and was designated as a reference site for other public healthcare institutions." },
    ],
    ctaText: "Build Your Intelligent Healthcare Command Centre",
    galleryImages: [
      { id: 7, src: "https://readdy.ai/api/search-image?query=Professional%20photograph%20of%20a%20modern%20hospital%20command%20centre%20interior%20with%20a%20large%20central%20video%20wall%20displaying%20patient%20flow%20analytics%20bed%20occupancy%20maps%20and%20real-time%20emergency%20department%20status%20indicators%20with%20healthcare%20operations%20staff%20seated%20at%20ergonomic%20monitoring%20workstations%20in%20a%20dimly%20lit%20professional%20clinical%20operations%20environment&width=1200&height=800&seq=356&orientation=landscape", alt: "Completed hospital command centre with live patient flow dashboards", caption: "Full command centre during active operations" },
      { id: 8, src: "https://readdy.ai/api/search-image?query=Photograph%20showing%20AV%20technicians%20in%20protective%20medical%20scrubs%20and%20masks%20carefully%20installing%20video%20wall%20panels%20in%20a%20hospital%20corridor%20with%20temporary%20infection%20control%20barriers%20and%20clean%20room%20protocols%20visible%20in%20a%20working%20hospital%20environment%20with%20medical%20staff%20passing%20by%20in%20the%20background&width=1200&height=800&seq=357&orientation=landscape", alt: "Technicians installing equipment under hospital infection control protocols", caption: "Installation adhering to strict hospital infection control protocols" },
      { id: 9, src: "https://readdy.ai/api/search-image?query=Close-up%20photograph%20of%20multiple%20large%20display%20screens%20in%20a%20hospital%20command%20centre%20showing%20detailed%20bed%20management%20dashboards%20with%20colour-coded%20ICU%20high-dependency%20and%20general%20ward%20occupancy%20data%20real-time%20patient%20flow%20metrics%20and%20discharge%20turnaround%20time%20analytics%20in%20a%20professional%20medical%20operations%20setting&width=1200&height=800&seq=358&orientation=landscape", alt: "Bed management and patient flow dashboard screens", caption: "Real-time bed management tracking across all 1,200 beds" },
      { id: 10, src: "https://readdy.ai/api/search-image?query=Photograph%20of%20a%20hospital%20server%20room%20with%20neatly%20organised%20server%20racks%20displaying%20network%20switches%20fibre%20optic%20patch%20panels%20and%20redundant%20power%20supplies%20with%20glowing%20indicator%20lights%20showing%20system%20health%20status%20in%20a%20clean%20temperature-controlled%20clinical%20IT%20infrastructure%20environment&width=1200&height=800&seq=359&orientation=landscape", alt: "Server room with redundant controller and network infrastructure", caption: "Redundant server infrastructure powering the command centre" },
      { id: 11, src: "https://readdy.ai/api/search-image?query=Professional%20photograph%20of%20a%20hospital%20facilities%20monitoring%20dashboard%20displayed%20on%20a%20large%20screen%20showing%20IoT%20sensor%20data%20from%20HVAC%20systems%20medical%20gas%20pipelines%20fire%20safety%20equipment%20and%20lift%20operations%20with%20real-time%20status%20indicators%20and%20alert%20notifications%20in%20a%20clinical%20engineering%20monitoring%20room&width=1200&height=800&seq=360&orientation=landscape", alt: "Facilities integration dashboard showing IoT sensor data", caption: "IoT sensor integration for facilities monitoring" },
      { id: 12, src: "https://readdy.ai/api/search-image?query=Photograph%20of%20healthcare%20administrators%20and%20clinical%20operations%20managers%20in%20a%20meeting%20room%20reviewing%20printed%20analytics%20reports%20and%20performance%20dashboards%20showing%20ED%20wait%20time%20reduction%20metrics%20and%20bed%20turnover%20efficiency%20improvements%20on%20large%20wall-mounted%20displays%20in%20a%20modern%20hospital%20administrative%20office&width=1200&height=800&seq=361&orientation=landscape", alt: "Hospital leadership reviewing operational performance metrics", caption: "Leadership reviewing 41% wait time reduction metrics" },
    ],
  },
  {
    id: 3,
    slug: "smart-campus-av",
    title: "Smart Campus AV",
    location: "Nanyang Technological University, Singapore",
    client: "Nanyang Technological University",
    sector: "Education",
    completionDate: "Q1 2026",
    heroDescription: "A campus-wide intelligent AV ecosystem spanning 12 buildings with AI-powered digital signage, 50+ automated lecture halls, smart room booking, and computer vision analytics — serving 33,000 students and 4,000 staff.",
    heroImageUrl: "https://readdy.ai/api/search-image?query=Professional%20photograph%20of%20a%20modern%20university%20campus%20with%20large%20digital%20signage%20displays%20showing%20wayfinding%20information%20and%20campus%20announcements%20mounted%20in%20a%20bright%20contemporary%20atrium%20with%20students%20walking%20through%20and%20natural%20daylight%20streaming%20through%20skylights%20in%20a%20tropical%20architectural%20setting&width=1600&height=700&seq=304&orientation=landscape",
    overview: "NTU — one of Asia's top-ranked universities — embarked on an ambitious Smart Campus initiative to transform their ageing AV infrastructure across 12 buildings into an intelligent, AI-driven ecosystem. The project scope included 50+ automated lecture halls, 180 digital signage endpoints, a campus-wide room booking system, and a centralised AV management platform. The goal was to eliminate the 40% reported AV-related class disruption rate and provide a seamless, self-service technology experience for 33,000 students and 4,000 staff.",
    challenge: "The campus spans 200 hectares with 12 buildings ranging from 1960s-era lecture theatres to brand-new smart classrooms — each with wildly different cabling infrastructure, room acoustics, and power availability. The legacy AV setup was a patchwork of equipment from six different vendors with no central management, leading to a 40% class disruption rate from AV failures. Additionally, all 50+ lecture halls had to remain operational throughout the 14-month deployment — no room could be taken offline for more than 48 consecutive hours during term time.",
    solution: "We deployed a phased rollout across four academic zones, each taking approximately 3.5 months. Every lecture hall received a standardised AV rack with AI-powered auto-tracking cameras, beamforming ceiling microphones, and a unified Crestron control panel. The 180 digital signage endpoints run on our Chope AI content engine with computer vision analytics that measure dwell time, audience demographics, and engagement rates. The campus-wide room booking system — powered by Chope AI — predicts space demand, suggests optimal rooms, and auto-releases no-show bookings after 15 minutes.",
    overviewImageUrl: "https://readdy.ai/api/search-image?query=Wide%20angle%20photograph%20of%20a%20modern%20automated%20university%20lecture%20hall%20with%20large%20projection%20screens%20ceiling%20mounted%20AI%20tracking%20cameras%20beamforming%20microphones%20and%20tiered%20seating%20with%20students%20using%20laptops%20in%20a%20contemporary%20educational%20environment%20with%20warm%20wood%20finishes%20and%20clean%20architectural%20design&width=800&height=600&seq=305&orientation=landscape",
    features: [
      { icon: "ri-camera-ai-line", title: "AI Auto-Tracking Cameras", description: "PTZ cameras with on-device AI that autonomously track lecturers as they move across the stage — no wearable dongles required. Auto-framing adjusts in real time for whiteboard content, slide presentation, and demonstrator close-ups with configurable shot presets." },
      { icon: "ri-mic-line", title: "Beamforming Ceiling Microphones", description: "Multi-array ceiling microphones with AI-driven acoustic beamforming that isolates the speaker's voice from ambient noise, enabling crystal-clear lecture capture and hybrid learning — even in 300-seat theatres with challenging acoustics." },
      { icon: "ri-slideshow-line", title: "Digital Signage Network", description: "180 IP-connected displays across 12 buildings running Chope AI content engine — delivering personalised wayfinding, lecture reminders, emergency alerts, and campus announcements. Computer vision analytics measure dwell time and demographic engagement for content optimisation." },
      { icon: "ri-calendar-check-line", title: "Smart Room Booking", description: "Chope AI-powered booking system across 500+ spaces predicts demand patterns, suggests optimal room assignments, auto-releases no-shows after 15 minutes, and integrates with NTU's existing Microsoft 365 calendar — reducing booking conflicts by 67%." },
      { icon: "ri-computer-line", title: "Centralised AV Management", description: "Single-pane-of-glass dashboard for the campus AV team to monitor, control, and troubleshoot all 50+ rooms remotely — with automated health checks, firmware updates, and predictive maintenance alerts that flag potential failures before they disrupt classes." },
      { icon: "ri-global-line", title: "Hybrid Learning Infrastructure", description: "Every automated lecture hall supports simultaneous in-person and remote attendance with one-touch recording, automatic lecture capture upload to the university LMS, and real-time AI-generated closed captions in English and Mandarin." },
    ],
    metrics: [
      { value: "50+", label: "Automated Halls" },
      { value: "180", label: "Signage Endpoints" },
      { value: "67%", label: "Fewer Conflicts" },
      { value: "33,000", label: "Students Served" },
    ],
    technologies: ["Crestron Control Systems", "Chope AI Content Engine", "AI PTZ Auto-Tracking Cameras", "Beamforming Ceiling Arrays", "IP-Based Signage Network", "Microsoft 365 Calendar API", "LMS Integration Layer", "Predictive Maintenance AI"],
    results: [
      { title: "92% Reduction in AV Disruptions", description: "Class disruption rate from AV failures plummeted from 40% to just 3.2% — driven by the centralised management dashboard enabling remote troubleshooting and the predictive maintenance AI pre-emptively flagging 23 potential failures before they impacted lectures." },
      { title: "67% Fewer Booking Conflicts", description: "The Chope AI room booking system's demand prediction and auto-release features eliminated 67% of double-bookings and no-show ghost reservations — recovering an estimated 1,400 teaching hours per semester that were previously wasted on booking disputes." },
      { title: "4.8/5 Faculty Satisfaction", description: "Post-deployment survey across 320 faculty members returned an average satisfaction score of 4.8 out of 5 — with particular praise for the one-touch recording, AI auto-tracking camera intelligence, and the seamless hybrid learning experience." },
      { title: "National Reference Site Designation", description: "NTU's Smart Campus AV deployment was designated by MOE as a national reference site for higher education technology transformation — receiving visits from 14 other universities across ASEAN seeking to replicate the intelligent campus model." },
    ],
    ctaText: "Transform Your Campus with Intelligent AV",
    galleryImages: [
      { id: 13, src: "https://readdy.ai/api/search-image?query=Wide%20angle%20photograph%20of%20a%20fully%20automated%20modern%20university%20lecture%20hall%20with%20tiered%20seating%20a%20large%20projection%20screen%20on%20stage%20AI-powered%20ceiling-mounted%20tracking%20cameras%20beamforming%20microphone%20arrays%20integrated%20into%20the%20ceiling%20and%20students%20using%20laptops%20in%20a%20bright%20contemporary%20educational%20environment%20with%20warm%20wood%20accents&width=1200&height=800&seq=362&orientation=landscape", alt: "Fully automated lecture hall with AI tracking cameras and beamforming microphones", caption: "Automated lecture hall with AI tracking and hybrid learning capabilities" },
      { id: 14, src: "https://readdy.ai/api/search-image?query=Professional%20photograph%20of%20a%20university%20campus%20atrium%20with%20multiple%20digital%20signage%20displays%20mounted%20on%20pillars%20and%20walls%20showing%20wayfinding%20maps%20campus%20event%20announcements%20and%20lecture%20schedule%20information%20in%20a%20bright%20modern%20tropical%20architecture%20setting%20with%20natural%20daylight%20streaming%20through%20skylights&width=1200&height=800&seq=363&orientation=landscape", alt: "Digital signage endpoints in campus atrium showing wayfinding and announcements", caption: "180 digital signage endpoints deployed across 12 buildings" },
      { id: 15, src: "https://readdy.ai/api/search-image?query=Close-up%20photograph%20of%20a%20wall-mounted%20digital%20room%20booking%20tablet%20outside%20a%20university%20classroom%20door%20showing%20green%20available%20status%20with%20the%20Chope%20AI%20interface%20displaying%20upcoming%20schedule%20time%20slots%20and%20booking%20QR%20code%20in%20a%20clean%20modern%20academic%20building%20corridor%20with%20glass%20walls%20and%20polished%20floors&width=1200&height=800&seq=364&orientation=landscape", alt: "Chope AI room booking panel outside a university classroom", caption: "Chope AI smart room booking reducing conflicts by 67%" },
      { id: 16, src: "https://readdy.ai/api/search-image?query=Photograph%20of%20a%20neatly%20organised%20AV%20equipment%20rack%20installation%20inside%20a%20university%20technical%20room%20showing%20Crestron%20control%20processors%20network%20switches%20cable%20management%20trays%20with%20velcro-tied%20ethernet%20bundles%20and%20labelled%20patch%20panels%20in%20a%20clean%20modern%20server%20closet%20with%20LED%20status%20indicators%20glowing&width=1200&height=800&seq=365&orientation=landscape", alt: "Standardised AV rack installation in university technical room", caption: "Standardised AV rack deployed across all 50+ lecture halls" },
      { id: 17, src: "https://readdy.ai/api/search-image?query=Professional%20photograph%20of%20a%20university%20AV%20management%20dashboard%20displayed%20on%20a%20large%20monitor%20showing%20real-time%20device%20health%20status%20for%2050%20lecture%20halls%20with%20green%20yellow%20and%20red%20indicators%20firmware%20update%20progress%20bars%20and%20predictive%20maintenance%20alert%20notifications%20in%20a%20campus%20IT%20operations%20office&width=1200&height=800&seq=366&orientation=landscape", alt: "Centralised AV management dashboard showing device health across campus", caption: "Single-pane-of-glass dashboard for campus-wide AV management" },
      { id: 18, src: "https://readdy.ai/api/search-image?query=Wide%20angle%20aerial%20photograph%20of%20a%20modern%20tropical%20university%20campus%20with%20lush%20greenery%20multiple%20academic%20buildings%20connected%20by%20covered%20walkways%20a%20central%20plaza%20with%20students%20gathering%20and%20visible%20digital%20signage%20installations%20blending%20into%20the%20contemporary%20architecture%20under%20bright%20natural%20sunlight%20in%20Singapore&width=1200&height=800&seq=367&orientation=landscape", alt: "Aerial view of NTU campus showing all 12 buildings in the Smart Campus project", caption: "Campus-wide deployment spanning 200 hectares and 12 buildings" },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectDetail | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getRelatedProjects(currentId: number, limit: number = 2): ProjectDetail[] {
  return projects.filter((p) => p.id !== currentId).slice(0, limit);
}