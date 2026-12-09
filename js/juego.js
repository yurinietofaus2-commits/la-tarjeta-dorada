(function () {
  "use strict";

  const CLAVE = "orient-express-casas-altas-v1";
  const $ = (id) => document.getElementById(id);
  const total = PARADAS.length;
  const letras = PARADAS.map((p) => (p.letra || "?").toUpperCase());

  // ---------- Estado (guardado en el móvil para no perder el progreso) ----------
  let estado = { fase: "intro", parada: 0, ayudas: {} };

  function cargar() {
    try {
      const g = JSON.parse(localStorage.getItem(CLAVE));
      if (g && typeof g.parada === "number") estado = Object.assign(estado, g);
    } catch (e) { /* sin almacenamiento: seguimos en memoria */ }
  }
  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch (e) {}
  }
  function reiniciar() {
    try { localStorage.removeItem(CLAVE); } catch (e) {}
    estado = { fase: "intro", parada: 0, ayudas: {} };
    try { if (final) { final.pause(); final.currentTime = 0; } } catch (e) {}
    mostrar("intro");
  }

  // ---------- Utilidades ----------
  function normalizar(t) {
    return String(t || "")
      .toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9ñ ]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
  // "ca-30" y "ca 30" y "ca30" deben valer igual
  const compacto = (t) => normalizar(t).replace(/ /g, "");

  function esCorrecta(texto, parada) {
    const r = compacto(texto);
    if (!r) return false;
    return parada.respuestas.some((ok) => {
      const o = compacto(ok);
      return parada.contiene ? r === o || r.includes(o) : r === o;
    });
  }

  function parrafos(contenedor, lista, clase) {
    contenedor.innerHTML = "";
    lista.forEach((t) => {
      const p = document.createElement("p");
      if (clase) p.className = clase;
      p.textContent = t;
      contenedor.appendChild(p);
    });
  }

  function vibrar(ms) { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} }

  // ---------- Pantallas ----------
  function mostrar(fase) {
    estado.fase = fase;
    guardar();
    document.querySelectorAll(".pantalla").forEach((s) => s.classList.remove("activa"));
    const s = $("pantalla-" + fase);
    // reinicia la animación de entrada
    void s.offsetWidth;
    s.classList.add("activa");
    window.scrollTo(0, 0);

    if (fase === "intro") pintarIntro();
    if (fase === "parada") pintarParada();
    if (fase === "acierto") pintarAcierto();
    if (fase === "enigma") pintarEnigma();
    if (fase === "final") pintarFinal();
    if (typeof sonar === "function") { try { if (fase === "final" && final) { final.currentTime = 0; } if (!document.hidden) sonar(); pintarBotonMusica(); } catch (e) {} }
  }

  function pintarIntro() {
    $("intro-pasajera").textContent = CONFIG.pasajera;
    $("intro-img").src = INTRO.imagen;
    parrafos($("intro-texto"), INTRO.texto);
    $("intro-firma").textContent = "— " + CONFIG.firma;
    const hayProgreso = estado.parada > 0;
    $("btn-continuar").classList.toggle("oculto", !hayProgreso);
    $("btn-empezar").textContent = hayProgreso ? "Empezar de nuevo" : "Empezar la búsqueda";
  }

  function pintarProgreso() {
    const cont = $("progreso");
    cont.innerHTML = "";
    for (let i = 0; i < total; i++) {
      const s = document.createElement("span");
      if (i < estado.parada) { s.className = "hecho"; s.textContent = letras[i] || "✓"; }
      else if (i === estado.parada) s.className = "actual";
      cont.appendChild(s);
    }
  }

  function pintarParada() {
    const p = PARADAS[estado.parada];
    pintarProgreso();
    $("parada-num").textContent = "Guardián " + (estado.parada + 1) + " de " + total;
    $("parada-titulo").textContent = p.titulo;
    $("parada-img").src = p.imagen;
    $("parada-relato").textContent = p.relato;
    $("parada-pista").textContent = p.pista;
    const ub = $("btn-ubicacion");
    if (!ub) {} else if (p.ubicacion) {
      ub.href = "https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=" + p.ubicacion.join(",");
      ub.classList.remove("oculto");
    } else ub.classList.add("oculto");
    $("parada-ayuda").textContent = p.ayuda;
    const vista = !!estado.ayudas[p.id];
    $("parada-ayuda").classList.toggle("oculto", !vista);
    $("btn-ayuda").classList.toggle("oculto", vista);
    $("parada-pregunta").textContent = p.pregunta;
    $("respuesta").value = "";
    $("parada-error").textContent = "";
  }

  function pintarAcierto() {
    const i = estado.parada - 1; // ya avanzado
    const p = PARADAS[i];
    $("acierto-num").textContent = "Pedazo " + (i + 1) + " de " + total + " recuperado";
    $("acierto-letra").textContent = letras[i] || "★";
    $("acierto-titulo").textContent = p.titulo;
    $("acierto-texto").textContent = p.revelacion;
    $("btn-siguiente").textContent =
      estado.parada >= total ? "Unir los siete pedazos" : "Buscar al siguiente guardián";
  }

  function pintarEnigma() {
    $("enigma-titulo").textContent = ENIGMA.titulo;
    parrafos($("enigma-texto"), [].concat(ENIGMA.texto), "relato");
    $("enigma-pregunta").textContent = ENIGMA.pregunta;
    const c = $("mezcla");
    c.innerHTML = "";
    letras.forEach((l) => { const s = document.createElement("span"); s.textContent = l; c.appendChild(s); });
    $("enigma").value = "";
    $("enigma-error").textContent = "";
  }

  function pintarFinal() {
    $("final-titulo").textContent = FINAL.titulo;
    $("final-img").src = FINAL.imagen;
    $("final-vagon").src = FINAL.imagenVagon;
    $("btn-anden").href = CONFIG.enlaceAnden;
    parrafos($("final-mensaje"), FINAL.mensaje);
    $("final-firma").textContent = FINAL.firmaFinal;
    lanzarConfeti();
  }

  // ---------- Eventos ----------
  let fallos = 0;

  $("btn-empezar").addEventListener("click", () => {
    estado = { fase: "parada", parada: 0, ayudas: {} };
    mostrar("parada");
  });
  $("btn-continuar").addEventListener("click", () => {
    mostrar(estado.parada >= total ? "enigma" : "parada");
  });

  $("btn-ayuda").addEventListener("click", () => {
    const p = PARADAS[estado.parada];
    estado.ayudas[p.id] = true;
    guardar();
    $("parada-ayuda").classList.remove("oculto");
    $("btn-ayuda").classList.add("oculto");
  });

  $("form-respuesta").addEventListener("submit", (e) => {
    e.preventDefault();
    const p = PARADAS[estado.parada];
    const texto = $("respuesta").value;
    if (!texto.trim()) return;
    if (esCorrecta(texto, p)) {
      vibrar([60, 40, 120]);
      $("respuesta").blur();
      estado.parada += 1;
      mostrar("acierto");
    } else {
      vibrar(200);
      $("parada-error").textContent = FALLOS[fallos++ % FALLOS.length];
      const f = $("form-respuesta");
      f.classList.remove("temblor"); void f.offsetWidth; f.classList.add("temblor");
    }
  });

  $("btn-siguiente").addEventListener("click", () => {
    mostrar(estado.parada >= total ? "enigma" : "parada");
  });

  $("form-enigma").addEventListener("submit", (e) => {
    e.preventDefault();
    const validas = [CONFIG.palabraFinal].concat(CONFIG.palabraFinalAlternativas || []).map(compacto);
    if (validas.includes(compacto($("enigma").value))) {
      vibrar([80, 50, 80, 50, 300]);
      $("enigma").blur();
      mostrar("final");
    } else {
      vibrar(200);
      $("enigma-error").textContent = "Las piezas no encajan así. Prueba otro orden…";
      const f = $("form-enigma");
      f.classList.remove("temblor"); void f.offsetWidth; f.classList.add("temblor");
    }
  });

  let confirmando = false;
  $("btn-reiniciar-final").addEventListener("click", (e) => {
    if (confirmando) { confirmando = false; e.target.textContent = "Volver a empezar"; reiniciar(); return; }
    confirmando = true;
    e.target.textContent = "¿Seguro? Pulsa otra vez para borrar el progreso";
    setTimeout(() => { confirmando = false; e.target.textContent = "Volver a empezar"; }, 4000);
  });


  // ---------- Música ----------
  const ambiente = $("musica-ambiente");
  const final = $("musica-final");
  const btnMusica = $("btn-musica");
  const CLAVE_MUSICA = "tarjeta-dorada-musica";
  let musicaActiva = true;
  try { musicaActiva = localStorage.getItem(CLAVE_MUSICA) !== "off"; } catch (e) {}
  if (ambiente) ambiente.volume = 0.45;
  if (final) final.volume = 0.8;

  function pistaActual() { return estado.fase === "final" ? final : ambiente; }

  function fundir(audio, hasta, ms, alTerminar) {
    if (!audio) return;
    const desde = audio.volume, pasos = 20; let n = 0;
    clearInterval(audio._fade);
    audio._fade = setInterval(() => {
      n++; audio.volume = Math.max(0, Math.min(1, desde + (hasta - desde) * (n / pasos)));
      if (n >= pasos) { clearInterval(audio._fade); if (alTerminar) alTerminar(); }
    }, ms / pasos);
  }

  function sonar() {
    if (!musicaActiva || !ambiente || !final) return;
    const p = pistaActual(), otra = p === final ? ambiente : final;
    if (!otra.paused) fundir(otra, 0, 1200, () => otra.pause());
    if (p.paused) {
      if (p === final && p.ended) return;
      p.volume = 0; const obj = p === final ? 0.8 : 0.45;
      const pr = p.play(); if (pr && pr.catch) pr.catch(() => {});
      fundir(p, obj, p === final ? 400 : 1500);
    }
  }

  function silenciar() { [ambiente, final].forEach((a) => a && a.pause()); }

  function sonando() { return (ambiente && !ambiente.paused) || (final && !final.paused); }
  function pintarBotonMusica() {
    if (!btnMusica) return;
    // Solo se ve si la música suena o si ya ha empezado la búsqueda (para poder reactivarla)
    btnMusica.classList.toggle("oculto", !(sonando() || estado.fase !== "intro"));
    btnMusica.textContent = musicaActiva ? "🔊" : "🔇";
    btnMusica.classList.toggle("silencio", !musicaActiva);
    btnMusica.setAttribute("aria-label", musicaActiva ? "Silenciar música" : "Activar música");
  }

  [ambiente, final].forEach((au) => au && ["playing", "pause", "ended"].forEach((ev) => au.addEventListener(ev, pintarBotonMusica)));

  if (btnMusica) btnMusica.addEventListener("click", (e) => {
    e.stopPropagation();
    musicaActiva = !musicaActiva;
    try { localStorage.setItem(CLAVE_MUSICA, musicaActiva ? "on" : "off"); } catch (er) {}
    pintarBotonMusica();
    if (musicaActiva) { if (final && estado.fase === "final") final.currentTime = 0; sonar(); } else silenciar();
  });

  // El navegador solo deja sonar audio tras un toque: arrancamos en la primera interacción
  document.addEventListener("pointerdown", function primerToque() {
    pintarBotonMusica(); sonar();
  }, { once: true, capture: true });

  // Pausa al cambiar de app o bloquear el móvil; sigue al volver
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) silenciar(); else if (musicaActiva && pistaActual() === ambiente) sonar();
  });

  // ---------- Humo de locomotora ----------
  (function humo() {
    const h = $("humo");
    for (let i = 0; i < 9; i++) {
      const b = document.createElement("i");
      b.style.left = Math.random() * 100 + "%";
      b.style.animationDuration = 14 + Math.random() * 14 + "s";
      b.style.animationDelay = -Math.random() * 20 + "s";
      h.appendChild(b);
    }
  })();

  // ---------- Confeti dorado ----------
  function lanzarConfeti() {
    const c = $("confeti");
    const ctx = c.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    c.width = innerWidth * dpr; c.height = innerHeight * dpr;
    ctx.scale(dpr, dpr);
    const colores = ["#c9a24a", "#e8cf8f", "#f4ead5", "#9e2b25", "#e05a50"];
    const piezas = Array.from({ length: 160 }, () => ({
      x: Math.random() * innerWidth,
      y: -20 - Math.random() * innerHeight,
      w: 6 + Math.random() * 6, h: 8 + Math.random() * 10,
      vy: 2 + Math.random() * 3, vx: -1 + Math.random() * 2,
      r: Math.random() * Math.PI, vr: -0.1 + Math.random() * 0.2,
      color: colores[(Math.random() * colores.length) | 0],
      corazon: Math.random() < 0.18,
    }));
    const inicio = performance.now();
    (function frame(t) {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      piezas.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = p.color;
        if (p.corazon) { ctx.font = "16px serif"; ctx.fillText("♥", -6, 6); }
        else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (t - inicio < 7000) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, innerWidth, innerHeight);
    })(inicio);
  }

  // ---------- Arranque ----------
  // Atajos para el organizador:
  //   ?reset        → borra el progreso
  //   ?parada=3     → salta a la parada 3 (para probar)
  //   ?final        → muestra directamente el billete
  const q = new URLSearchParams(location.search);
  cargar();
  if (q.has("reset")) { reiniciar(); history.replaceState(null, "", location.pathname); return; }
  if (q.has("parada")) {
    const n = Math.min(Math.max(parseInt(q.get("parada"), 10) || 1, 1), total);
    estado.parada = n - 1; mostrar("parada"); return;
  }
  if (q.has("final")) { estado.parada = total; mostrar("final"); return; }

  if (["parada", "acierto", "enigma", "final"].includes(estado.fase)) mostrar(estado.fase);
  else mostrar("intro");

  // Funciona sin cobertura una vez cargada
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
