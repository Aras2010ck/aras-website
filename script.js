const translations = {
  de: {
    navMusic:"Musik",navAbout:"Über mich",navGigs:"Gigs",navContact:"Kontakt",
    eyebrow:"DJ · ELECTRONIC MUSIC · SEIT 2022",
    heroIntro:"Gute Musik für alle. Eine besondere Atmosphäre und gemeinsame Erlebnisse.",
    discoverMusic:"Musik entdecken",moreAbout:"Mehr über ARAS",
    musicEyebrow:"AUSGEWÄHLTE SOUNDS",musicTitle:'Neueste <span>Mixes.</span>',
    mixNote:"Die Original-Cover und direkten Mix-Links werden im nächsten Schritt ergänzt.",
    aboutEyebrow:"DER MENSCH HINTER DER MUSIK",aboutTitle:'Musik bringt<br><span>uns zusammen.</span>',
    aboutText:"Ich bin Aras – DJ und Musikliebhaber mit einer Leidenschaft für elektronische Musik. Seit 2022 entwickle ich meinen eigenen musikalischen Weg und entdecke immer wieder neue Sounds und Einflüsse. Mein Ziel ist es, Musik für unterschiedliche Menschen zugänglich zu machen, eine besondere Atmosphäre zu schaffen und gemeinsame Erlebnisse zu ermöglichen.",
    nextEyebrow:"WAS KOMMT ALS NÄCHSTES",nextTitle:'Das nächste Kapitel<br><span>lädt gerade.</span>',
    gigsTitle:"Gigs & Events",gigsText:"Neue Termine und vergangene Auftritte werden hier veröffentlicht.",
    pressTitle:"Pressebereich",pressText:"Informationen, Kurzbiografie und Pressefotos für Veranstalter.",
    radioTitle:"Radio",radioText:"Ein eigener Bereich für zukünftige Shows und Streams.",
    contactEyebrow:"IN VERBINDUNG BLEIBEN",contactTitle:'Have a good<br><span>one.</span>',
    contactText:"Für Fragen, musikalischen Austausch und Anfragen.",newsletter:"Updates abonnieren ↗",footerNote:"Mit Musik gestaltet."
  },
  en: {
    navMusic:"Music",navAbout:"About",navGigs:"Gigs",navContact:"Contact",
    eyebrow:"DJ · ELECTRONIC MUSIC · SINCE 2022",
    heroIntro:"Good music for everyone. A special atmosphere and shared experiences.",
    discoverMusic:"Explore music",moreAbout:"More about ARAS",
    musicEyebrow:"SELECTED SOUNDS",musicTitle:'Latest <span>mixes.</span>',
    mixNote:"Original artwork and direct mix links will be added in the next step.",
    aboutEyebrow:"THE PERSON BEHIND THE MUSIC",aboutTitle:'Music brings<br><span>us together.</span>',
    aboutText:"I'm Aras – a DJ and music enthusiast with a passion for electronic music. Since 2022, I've been developing my own musical journey and exploring new sounds and influences. My goal is to bring people together through music, create a special atmosphere and make shared experiences possible.",
    nextEyebrow:"WHAT'S NEXT",nextTitle:'The next chapter<br><span>is loading.</span>',
    gigsTitle:"Gigs & Events",gigsText:"New dates and past appearances will be published here.",
    pressTitle:"Press Kit",pressText:"Information, short biography and press photos for event organizers.",
    radioTitle:"Radio",radioText:"A dedicated space for future shows and streams.",
    contactEyebrow:"LET'S CONNECT",contactTitle:'Have a good<br><span>one.</span>',
    contactText:"For questions, music-related conversations and bookings.",newsletter:"Subscribe for updates ↗",footerNote:"Built around music."
  }
};
let language = "de";
const switcher = document.getElementById("languageSwitch");
function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (translations[next][key]) node.innerHTML = translations[next][key];
  });
  switcher.textContent = next === "de" ? "EN" : "DE";
  switcher.setAttribute("aria-label", next === "de" ? "Switch to English" : "Auf Deutsch wechseln");
}
switcher.addEventListener("click", () => setLanguage(language === "de" ? "en" : "de"));
document.getElementById("year").textContent = new Date().getFullYear();
