gsap.registerPlugin(ScrollTrigger);
lucide.createIcons();

// --- LOADER & HERO ENTRANCE ---
const tl = gsap.timeline();
tl.to("#loader-bar", { width: "100%", duration: 2.5, ease: "power4.inOut" })
  .to("#loader", { yPercent: -100, duration: 1.2, ease: "expo.inOut" })
  .to("#main-nav", { opacity: 1, y: 0, duration: 1 }, "-=0.5")
  .to(".hero-reveal", { y: 0, opacity: 1, stagger: 0.2, duration: 1.5, ease: "power4.out" }, "-=0.8")
  .to("#system-status", { opacity: 1, x: -20, duration: 1 }, "-=1");

// --- REACTIVE CURSOR ---
const dot = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
document.addEventListener('mousemove', (e) => {
    gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.1 });
    gsap.to(ring, { x: e.clientX - 20, y: e.clientY - 20, duration: 0.3 });
});

// --- TERMINAL LOGIC ---
const termOverlay = document.getElementById('terminal-overlay');
const termInput = document.getElementById('terminal-input');
const termResults = document.getElementById('terminal-results');

function toggleTerminal() {
    const isVisible = termOverlay.style.display === 'block';
    termOverlay.style.display = isVisible ? 'none' : 'block';
    if (!isVisible) termInput.focus();
}

window.addEventListener('keydown', (e) => {
    if (e.key === '`') { e.preventDefault(); toggleTerminal(); }
    if (e.key === 'Escape') { termOverlay.style.display = 'none'; }
});

termInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const cmd = termInput.value.toLowerCase().trim();
        termInput.value = '';
        processCommand(cmd);
    }
});

function processCommand(cmd) {
    let output = '';
    switch(cmd) {
        case 'help': output = 'AVAILABLE: ABOUT, WORKS, CLEAR, EXIT, GITHUB'; break;
        case 'about': document.querySelector('#about').scrollIntoView(); toggleTerminal(); break;
        case 'works': document.querySelector('#works').scrollIntoView(); toggleTerminal(); break;
        case 'clear': termResults.innerHTML = ''; return;
        case 'exit': toggleTerminal(); return;
        case 'github': window.open('https://github.com/fahmidaoyshi'); break;
        default: output = `COMMAND NOT RECOGNIZED: ${cmd}`;
    }
    const p = document.createElement('p');
    p.innerHTML = `> ${output}`;
    termResults.prepend(p);
}

// --- LIVE STATUS UPDATE ---
function updateStatus() {
    const options = { timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
    const timeStr = new Intl.DateTimeFormat('en-GB', options).format(new Date());
    if(document.getElementById('dhaka-time')) {
        document.getElementById('dhaka-time').innerText = `TIME: ${timeStr} GMT+6`;
    }
}
setInterval(updateStatus, 1000);

// --- SCROLL REVEALS ---
gsap.from("#about-img-wrap", {
    scrollTrigger: { trigger: "#about", scrub: true },
    x: -100, opacity: 0, rotate: -10
});

gsap.from(".skill-card", {
    scrollTrigger: { trigger: "#skills-grid", start: "top 80%" },
    y: 50, opacity: 0, stagger: 0.1, duration: 1, ease: "power4.out"
});