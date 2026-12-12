(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const S = window.SITE, P = window.PROJECTS;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;
  const wa = text => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`;
  const tags = list => `<div class="tags">${list.map(t => `<span>${t}</span>`).join("")}</div>`;

  /* ---------- content ---------- */
  const services = [
    ["💻", "Source code", "Clean, commented code that runs on your machine."],
    ["📘", "Documentation", "Report, technical notes and user guide."],
    ["📊", "Presentation", "Slides structured the way reviewers expect."],
    ["🛠️", "Setup help", "We get it installed and running with you."],
    ["🧠", "Code walkthrough", "Architecture and workflow explained clearly."],
    ["🎤", "Viva preparation", "Likely questions and a mock session."],
    ["🖥️", "Demo support", "Rehearse the live demo before the day."],
    ["🐞", "Bug fixes", "Troubleshooting when something breaks."],
    ["💬", "Mentor chat", "Ask doubts on WhatsApp or a call."],
    ["🔁", "After delivery", "Follow-up help once you have the project."]
  ];
  $("#serviceGrid").innerHTML = services.map(([i, t, d]) =>
    `<article class="card reveal"><div class="ico" aria-hidden="true">${i}</div><h3>${t}</h3><p>${d}</p></article>`).join("");

  const stack = ["Python", "Machine Learning", "Deep Learning", "Gen-AI", "NLP", "Computer Vision", "Blockchain", "Cybersecurity", "React", "Node.js", "Flask", "React Native"];
  $("#track").innerHTML = [...stack, ...stack].map(t => `<span>${t}</span>`).join("");

  $("#plans").innerHTML = S.plans.map(p => `
    <article class="plan reveal ${p.popular ? "popular" : ""}">
      ${p.popular ? '<span class="badge">MOST POPULAR</span>' : ""}
      <h3>${p.name}</h3><small>${p.note}</small>
      <div class="price">${p.from ? "<em>Starting from</em>" : ""}${p.price}</div>
      <ul>${p.features.map(f => `<li>${f}</li>`).join("")}</ul>
      <a class="btn ${p.popular ? "btn-primary" : "btn-ghost"}" target="_blank" rel="noopener"
         href="${wa(`Hi BTech Build Space, I am interested in the ${p.name} plan.`)}">Get ${p.name}</a>
    </article>`).join("");

  const maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(S.address);
  const info = [
    ["💬", "WhatsApp: " + S.phone, wa("Hi BTech Build Space, I need help with a project.")],
    ["📞", "Call: " + S.phone, "tel:" + S.phone.replace(/\s/g, "")],
    ["✉️", S.email, S.email && "mailto:" + S.email],
    ["📸", "Instagram: @btechbuildspace", S.instagram],
    ["📍", S.address, S.address && maps]
  ];
  $("#info").innerHTML = info.filter(i => i[2]).map(([i, t, h]) =>
    `<li><a href="${h}" ${h.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}><span aria-hidden="true">${i}</span>${t}</a></li>`).join("");
  if (!S.email) $('#form [value="mail"]').hidden = true;
  $("#fab").href = wa("Hi BTech Build Space!");
  $("#barWa").href = $("#fab").href;
  $("#barCall").href = "tel:" + S.phone.replace(/\s/g, "");
  $("#sendWa").href = wa("Hi BTech Build Space, I have a project. I am sending the details.");
  $("#year").textContent = new Date().getFullYear();

  /* ---------- project catalogue ---------- */
  const PAGE = 6;
  let domain = "All", shown = PAGE;
  const domains = ["All", ...new Set(P.flatMap(p => p[1]))];
  $("#filters").innerHTML = domains.map(d => {
    const n = d === "All" ? P.length : P.filter(p => p[1].includes(d)).length;
    return `<button type="button" class="filter" data-d="${d}" aria-pressed="${d === domain}">${d}<small>${n}</small></button>`;
  }).join("");

  function render() {
    const q = $("#q").value.trim().toLowerCase();
    const list = P.filter(p => (domain === "All" || p[1].includes(domain)) && p.flat().join(" ").toLowerCase().includes(q));
    if ($("#sort").value === "az") list.sort((a, b) => a[0].localeCompare(b[0]));
    $("#projectGrid").innerHTML = list.slice(0, shown).map((p, i) => `
      <article class="project" style="animation-delay:${(i % PAGE) * 60}ms">
        ${tags(p[1])}<h3>${p[0]}</h3><p>${p[2]}</p>
        <button type="button" class="link" data-i="${P.indexOf(p)}">View details →</button>
      </article>`).join("");
    $("#count").textContent = list.length
      ? `Showing ${Math.min(shown, list.length)} of ${list.length} projects`
      : "No matching project. Send us your own idea using the contact form.";
    $("#more").hidden = shown >= list.length;
  }
  const reset = () => { shown = PAGE; render(); };
  $("#q").addEventListener("input", reset);
  $("#sort").addEventListener("change", reset);
  $("#more").addEventListener("click", () => { shown += PAGE; render(); });
  $("#filters").addEventListener("click", e => {
    const b = e.target.closest(".filter");
    if (!b) return;
    domain = b.dataset.d;
    $$(".filter").forEach(f => f.setAttribute("aria-pressed", f === b));
    reset();
  });
  render();

  /* ---------- two ways to start ---------- */
  const icons = { "AI": "🤖", "Machine Learning": "📈", "Deep Learning": "🧠", "Gen-AI": "✨", "NLP": "🗣️", "Computer Vision": "👁️", "Web Development": "🌐", "Mobile App": "📱", "IoT": "📡", "Data Science": "📊", "Cloud": "☁️", "Blockchain": "⛓️", "Cybersecurity": "🔐" };
  $("#domainGrid").innerHTML = domains.filter(d => d !== "All").map(d => {
    const n = P.filter(p => p[1].includes(d)).length;
    return `<button type="button" class="domain" data-d="${d}"><span aria-hidden="true">${icons[d] || "💻"}</span><b>${d}</b><small>${n} project${n > 1 ? "s" : ""}</small></button>`;
  }).join("");
  $("#domainGrid").addEventListener("click", e => {
    const b = e.target.closest(".domain");
    if (!b) return;
    $("#q").value = "";
    $$(".filter").find(f => f.dataset.d === b.dataset.d).click();
    $("#projects").scrollIntoView();
  });
  const choose = path => $$(".path").forEach(t => {
    const on = t.dataset.path === path;
    t.setAttribute("aria-selected", on);
    $("#panel-" + t.dataset.path).hidden = !on;
  });
  $$(".path").forEach(t => t.addEventListener("click", () => choose(t.dataset.path)));
  $$("[data-go]").forEach(a => a.addEventListener("click", () => choose(a.dataset.go)));

  const modal = $("#modal");
  $("#projectGrid").addEventListener("click", e => {
    const b = e.target.closest("[data-i]");
    if (!b) return;
    const [title, doms, desc, tech] = P[b.dataset.i];
    $("#modalBody").innerHTML = `${tags(doms)}<h3 id="mTitle">${title}</h3><p>${desc}</p>
      <ul><li>Built with ${tech.join(", ")}</li><li>Source code, report and slides</li><li>Walkthrough and viva preparation</li></ul>
      <div class="cta"><a class="btn btn-primary" target="_blank" rel="noopener" href="${wa(`Hi BTech Build Space, I am interested in "${title}".`)}">Enquire on WhatsApp</a></div>`;
    modal.showModal();
  });
  modal.addEventListener("click", e => { if (e.target === modal || e.target.closest(".close")) modal.close(); });

  /* ---------- contact form ---------- */
  $("#form").addEventListener("submit", e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const body = `Hi BTech Build Space,\nName: ${f.name}\nCollege: ${f.college || "-"}\nProject type: ${f.type}\nTopic: ${f.title || "-"}\nTechnology: ${f.tech || "-"}\nDeadline: ${f.deadline || "-"}\nRequirement: ${f.message}`;
    if (e.submitter?.value === "mail")
      location.href = `mailto:${S.email}?subject=${encodeURIComponent("Project enquiry: " + f.type)}&body=${encodeURIComponent(body)}`;
    else window.open(wa(body), "_blank", "noopener");
  });

  /* ---------- theme and menu ---------- */
  $("#theme").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  });
  const menu = $("#menu"), burger = $("#burger");
  const setMenu = open => { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", e => { if (e.target.tagName === "A") setMenu(false); });
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  /* ---------- scroll effects ---------- */
  const links = $$("#menu a");
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    $("#progress").style.transform = `scaleX(${max ? scrollY / max : 0})`;
    $("#nav").classList.toggle("stuck", scrollY > 10);
    $("#totop").classList.toggle("show", scrollY > 700);
    const tl = $("#timeline"), r = tl.getBoundingClientRect();
    tl.style.setProperty("--fill", Math.min(1, Math.max(0, (innerHeight * .9 - r.top) / (innerHeight * .5))));
    let current = "";
    $$("main section[id]").forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) current = "#" + s.id; });
    links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === current));
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  $("#totop").addEventListener("click", () => scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }));

  const counter = el => {
    const end = +el.dataset.count, start = performance.now();
    const step = now => {
      const k = Math.min(1, (now - start) / 1200);
      el.textContent = Math.round(end * k);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    $$("[data-count]", en.target).forEach(counter);
    io.unobserve(en.target);
  }), { threshold: .12 });
  $$(".reveal").forEach(el => io.observe(el));

  /* ---------- typing headline ---------- */
  if (!calm) {
    const words = ["AI project", "major project", "web app", "mini project", "mobile app"];
    const out = $("#typed");
    let w = 0, c = words[0].length, del = true;
    const type = () => {
      c += del ? -1 : 1;
      out.textContent = words[w].slice(0, c);
      let wait = del ? 45 : 95;
      if (!del && c === words[w].length) { del = true; wait = 1800; }
      else if (del && c === 0) { del = false; w = (w + 1) % words.length; wait = 250; }
      setTimeout(type, wait);
    };
    setTimeout(type, 1800);
  }

  /* ---------- pointer effects ---------- */
  $("#serviceGrid").addEventListener("pointermove", e => {
    const card = e.target.closest(".card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", e.clientX - r.left + "px");
    card.style.setProperty("--my", e.clientY - r.top + "px");
  });

  if (fine && !calm) {
    const follow = (el, fn) => {
      el.addEventListener("pointermove", e => {
        const r = el.getBoundingClientRect();
        el.style.transform = fn((e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5);
      });
      el.addEventListener("pointerleave", () => el.style.transform = "");
    };
    $$(".magnetic").forEach(el => follow(el, (x, y) => `translate(${x * 10}px, ${y * 8}px)`));
    $$(".tilt").forEach(el => follow(el, (x, y) => `perspective(700px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`));
  }

  /* ---------- starfield with constellation lines ---------- */
  const cv = $("#stars"), ctx = cv.getContext("2d");
  let W, H, stars = [], frame = 0, visible = true;
  const mouse = { x: -999, y: -999 };
  function size() {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * d; cv.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    stars = Array.from({ length: Math.min(90, Math.round(W / 15)) }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.8 + .6
    }));
  }
  const line = (a, b, max) => {
    const dist = Math.hypot(a.x - b.x, a.y - b.y);
    if (dist > max) return;
    ctx.globalAlpha = (1 - dist / max) * .35;
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  };
  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = ctx.strokeStyle = "#1691ff";
    stars.forEach((s, i) => {
      s.x = (s.x + s.vx + W) % W; s.y = (s.y + s.vy + H) % H;
      ctx.globalAlpha = .55;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fill();
      for (let j = i + 1; j < stars.length; j++) line(s, stars[j], 115);
      line(s, mouse, 170);
    });
    frame = visible && !calm ? requestAnimationFrame(draw) : 0;
  }
  const restart = () => { cancelAnimationFrame(frame); size(); draw(); };
  let lastW = innerWidth;
  addEventListener("resize", () => { if (innerWidth !== lastW) { lastW = innerWidth; restart(); } });
  $("#top").addEventListener("pointermove", e => {
    const r = cv.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible && !frame && !calm) draw();
  }).observe(cv);
  restart();
})();
