(() => {

    // ---------- Book data: [id, title, author, kanji, year, genre, original title, synopsis] ----------
    const F = [
        ["cat", "I Am a Cat", "Natsume Soseki", "吾輩は猫である", 1905, "Satire", "Wagahai wa neko de aru", "A nameless stray cat observes the pretentious humans of a Meiji-era household with comic disdain."],
        ["kokoro", "Kokoro", "Natsume Soseki", "こゝろ", 1914, "Novel", "Kokoro", "A young student befriends an older man called Sensei and slowly learns the guilt he carries."],
        ["naomi", "Naomi", "Junichiro Tanizaki", "痴人の愛", 1925, "Novel", "Chijin no ai", "A clerk moulds a young café girl into a modern woman, and finds himself ruled by her."],
        ["nettles", "Some Prefer Nettles", "Junichiro Tanizaki", "蓼喰う虫", 1929, "Novel", "Tade kuu mushi", "A failing marriage is held together by habit while old and new Japan pull a couple apart."],
        ["sun", "The Setting Sun", "Osamu Dazai", "斜陽", 1947, "Novel", "Shayo", "An aristocratic family declines after the war, told through a daughter's fierce hope."],
        ["makioka", "The Makioka Sisters", "Junichiro Tanizaki", "細雪", 1948, "Novel", "Sasameyuki", "Four sisters of an Osaka merchant family struggle to marry well as their world fades."],
        ["snow", "Snow Country", "Yasunari Kawabata", "雪国", 1948, "Novel", "Yukiguni", "A wealthy idler visits a hot-spring town and a geisha whose devotion he cannot return."],
        ["go", "The Master of Go", "Yasunari Kawabata", "名人", 1951, "Novel", "Meijin", "A fictionalised account of the last great match of a veteran Go master against a young challenger."],
        ["mountain", "The Sound of the Mountain", "Yasunari Kawabata", "山の音", 1954, "Novel", "Yama no oto", "An ageing businessman hears the sound of death and watches his family quietly fracture."],
        ["temple", "The Temple of the Golden Pavilion", "Yukio Mishima", "金閣寺", 1956, "Novel", "Kinkakuji", "A stuttering acolyte grows obsessed with the beauty of the temple he serves."],
        ["wood", "Norwegian Wood", "Haruki Murakami", "ノルウェイの森", 1987, "Novel", "Noruwei no mori", "A Tokyo student looks back on love, loss and the friend who died young."],
        ["kitchen", "Kitchen", "Banana Yoshimoto", "キッチン", 1988, "Novella", "Kitchen", "After her grandmother dies, a young woman finds comfort in kitchens and an unusual new family."]
    ];

    // ---------- Generated cover and spine art (SVG data URIs) ----------
    const PAL = [["#1F3FB0", "#D9482B", "#EFE6D2", "#141414"], ["#D9482B", "#1F3FB0", "#EFE6D2", "#141414"], ["#141414", "#D9482B", "#EFE6D2", "#1F3FB0"], ["#EFE6D2", "#1F3FB0", "#D9482B", "#141414"]];
    const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

    function art(i, kind) {
        const b = F[i], p = PAL[i % 4], [A, Bc, C, D] = p, ink = "#141414", cream = "#EFE6D2", sf = "Georgia,'Times New Roman',serif", jp = "'Noto Sans JP','Hiragino Sans',sans-serif";
        let s;
        if (kind === "spine") {
            const bg = ["#D9C9A6", "#1F3FB0", "#EFE6D2", "#D9482B"][i % 4], fg = bg === "#1F3FB0" || bg === "#D9482B" ? cream : ink;
            s = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 142 840'><rect width='142' height='840' fill='${bg}'/><rect x='6' y='6' width='130' height='828' fill='none' stroke='${fg}' stroke-width='1.5' opacity='.6'/><circle cx='71' cy='70' r='34' fill='${i % 2 ? "#D9482B" : "#1F3FB0"}'/><rect x='37' y='70' width='68' height='34' fill='${bg}'/><path d='M37 104h68' stroke='${fg}' stroke-width='3'/><text transform='translate(86,150) rotate(90)' font-family="${sf}" font-weight='700' font-size='54' fill='${fg}' textLength='${Math.min(520, b[1].length * 34)}' lengthAdjust='spacingAndGlyphs'>${esc(b[1].toUpperCase())}</text><text x='71' y='740' text-anchor='middle' font-family="${sf}" font-size='17' letter-spacing='3' fill='${fg}'>${esc(b[2].split(" ").pop().toUpperCase())}</text><rect x='42' y='770' width='58' height='30' fill='none' stroke='${fg}' stroke-width='2'/><text x='71' y='792' text-anchor='middle' font-family="${sf}" font-weight='700' font-size='17' fill='${fg}'>BOOK</text></svg>`;
        }
        else {
            const words = b[1].toUpperCase().split(" "), lines = [];
            let cur = "";
            words.forEach(w => {
                if ((cur + " " + w).trim().length > 11 && cur) {
                    lines.push(cur);
                    cur = w;
                }
                else
                    cur = (cur + " " + w).trim();
            });
            lines.push(cur);
            const t = lines.map((l, k) => `<text x='36' y='${140 + k * 62}' font-family="${sf}" font-weight='700' font-size='58' fill='${D}' textLength='${Math.min(400, l.length * 34)}' lengthAdjust='spacingAndGlyphs'>${esc(l)}</text>`).join("");
            const m = [`<circle cx='237' cy='520' r='150' fill='${Bc}'/><g fill='${A}' opacity='.9'><rect x='60' y='520' width='354' height='14'/><rect x='60' y='550' width='354' height='24'/><rect x='60' y='590' width='354' height='36'/></g>`,
                `<path d='M40 700 L170 420 L260 580 L330 470 L440 700Z' fill='${A}'/><path d='M120 700 L240 520 L330 700Z' fill='${Bc}'/><circle cx='360' cy='390' r='44' fill='${D}'/>`,
                `<g fill='none' stroke-width='14'>${[0, 1, 2, 3, 4, 5].map(k => `<path d='M40 ${430 + k * 46} q49 -40 98 0 t98 0 t98 0 t98 0' stroke='${k % 2 ? Bc : A}'/>`).join("")}</g>`,
                `<g>${[0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<rect x='${70 + c * 112}' y='${400 + r * 74}' width='96' height='58' fill='${(r + c) % 3 == 0 ? Bc : (r + c) % 3 == 1 ? A : D}'/>`).join("")).join("")}</g>`][i % 4];
            s = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 474 900'><rect width='474' height='900' fill='${cream}'/><rect x='14' y='14' width='446' height='872' fill='none' stroke='${D}' stroke-width='2'/><text x='36' y='60' font-family="${sf}" font-size='15' letter-spacing='4' fill='${D}'>${esc(b[2].toUpperCase())}</text>${t}${m}<text x='36' y='790' font-family="${jp}" font-weight='800' font-size='44' fill='${A}'>${esc(b[3])}</text><text x='36' y='836' font-family="${sf}" font-size='17' letter-spacing='3' fill='${D}'>${b[4]} — ${esc(b[5].toUpperCase())}</text><rect x='368' y='812' width='64' height='34' fill='${D}'/><text x='400' y='836' text-anchor='middle' font-family="${sf}" font-weight='700' font-size='18' fill='${cream}'>BOOK</text></svg>`;
        }
        return "data:image/svg+xml;utf8," + encodeURIComponent(s);
    }
    const ART = [];
    for (let i = 0; i < 12; i++)
        ART.push({ spine: art(i, "spine"), cover: art(i, "cover") });

    function face(el, kind, i) {
        el.style.backgroundImage = `url("${ART[i][kind]}")`;
        el.style.backgroundSize = "100% 100%";
    }

    // ---------- Helpers and shared state ----------
    const $ = id => document.getElementById(id), N = 36, RM = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const mod = (a, n) => ((a % n) + n) % n, ss = x => x * x * (3 - 2 * x), sgn = Math.sign;
    const stage = $("stage"), tapes = [];
    for (let v = 0; v < N; v++) {
        const f = F[v % 12], t = document.createElement("div");
        t.className = "tape";
        t.dataset.v = v;
        t.innerHTML = '<div class="sp"></div><div class="cv"></div>';
        face(t.children[0], "spine", v % 12);
        face(t.children[1], "cover", v % 12);
        stage.appendChild(t);
        tapes.push({ el: t, sp: t.children[0], cv: t.children[1], lift: 0 });
    }

    // ---------- Timeline ruler ----------
    const tl = $("tl");
    const Y0 = 1905, SP = 85;
    for (let y = Y0; y <= 1990; y++) {
        const m = y % 10 == 0, k = document.createElement("i");
        k.className = "tick";
        k.style.cssText = `left:${(y - Y0) / SP * 100}%;height:${m ? 13 : 7}px;opacity:${m ? .75 : .4}`;
        tl.appendChild(k);
        if (m || y == Y0) {
            const l = document.createElement("span");
            l.className = "yr";
            l.textContent = y;
            l.style.left = (y - Y0) / SP * 100 + "%";
            if (y == Y0)
                l.style.transform = "none";
            if (y == 1990)
                l.style.transform = "translateX(-100%)";
            tl.appendChild(l);
        }
    }
    let H, ws, d, gap, U, P = 1400, XS = [], W = innerWidth, Hh = innerHeight;

    function measure() {
        H = $("probe").getBoundingClientRect().height;
        ws = H * 142 / 840;
        d = H * 474 / 900;
        gap = H * .035;
        U = innerWidth < 768 ? H * 1.05 : H * 1.3;
        W = innerWidth;
        Hh = innerHeight;
        XS = [0];
        let a = 0;
        for (let x = 0; x < 3 * U; x += 2) {
            a += 2 / (1 + Math.pow(x / U, 1.6));
            XS.push(a);
        }
        tapes.forEach(t => {
            t.sp.style.width = ws + "px";
            t.sp.style.left = -ws / 2 + "px";
            t.sp.style.transform = `translateZ(${d / 2}px)`;
            t.cv.style.width = d + "px";
            t.cv.style.left = -d / 2 + "px";
            t.cv.style.transform = `rotateY(90deg) translateZ(${ws / 2}px)`;
        });
    }
    addEventListener("resize", measure);

    // ---------- Arc geometry ----------
    const rel = (v, s) => {
        let r = mod(v - s, N);
        return r >= 18 ? r - N : r;
    };
    const B = r => Math.abs(r) < 1 ? (r + Math.sin(Math.PI * r) / Math.PI) / 2 : sgn(r) * .5;
    const Fa = r => r * (ws + gap) + (d - ws + 1.4 * gap) * B(r);
    const scl = x => 1 / (1 + Math.pow(Math.abs(x) / U, 1.6));
    const xsc = x => {
        const a = Math.abs(x) / 2, i = Math.min(XS.length - 2, Math.floor(a));
        return sgn(x) * (XS[i] + (XS[i + 1] - XS[i]) * (a - i));
    };
    let cursorY = 0, T = 17, s = 17, tiltX = 0, tiltY = 0, mx = W / 2, my = 0, cx = 0, cyy = 0, drag = null, moved = false, detailOpen = false, hov = -1, active = -1, wheelT, tyear = 1948, inkT = -1e5;
    measure();

    // ---------- Caption (mask slide) ----------

    function setText(mask, txt, dir) {
        const old = [...mask.children].filter(e => !e.dataset.gone);
        const n = document.createElement("span");
        n.textContent = txt;
        mask.appendChild(n);
        if (RM || !old.length && mask.children.length == 1 && !mask.dataset.init) {
            mask.dataset.init = 1;
            old.forEach(o => o.remove());
            return;
        }
        mask.dataset.init = 1;
        const o = { duration: 650, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" };
        n.animate([{ transform: `translateY(${dir * 105}%)` }, { transform: "translateY(0)" }], o);
        old.forEach(e => {
            e.dataset.gone = 1;
            const cur = getComputedStyle(e).transform;
            e.animate([{ transform: cur === "none" ? "translateY(0)" : cur }, { transform: `translateY(${-dir * 105}%)` }], o).onfinish = () => e.remove();
        });
    }

    function setActive(i, dir) {
        active = i;
        const f = F[i];
        setText($("mt"), f[1], dir);
        setText($("ms"), f[2] + " / " + f[3], dir);
        setText($("my"), f[4] + " — " + f[5].toUpperCase(), dir);
    }

    // ---------- Detail sheet ----------
    const det = $("detail"), texts = ["ds", "dt", "dm", "dy", "dc"], circles = [[150, 330, 0], [340, 600, 120], [250, 120, 220], [90, 760, 300], [400, 250, 360], [260, 860, 420], [230, 470, 180]], cEls = [];
    circles.forEach(c => {
        const e = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        e.setAttribute("cx", c[0]);
        e.setAttribute("cy", c[1]);
        e.setAttribute("r", 0);
        $("circ").appendChild(e);
        cEls.push(e);
    });

    function coverRect() {
        return tapes[mod(Math.round(T), N)].cv.getBoundingClientRect();
    }

    function clipFrom(r) {
        return `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 3px)`;
    }

    function openDetail() {
        if (detailOpen)
            return;
        detailOpen = true;
        $("cur").className = "cur";
        T = Math.round(T);
        const f = F[mod(T, 12)];
        $("ds").firstChild.textContent = f[2].toUpperCase() + " / " + f[3];
        $("dt").textContent = f[1];
        $("dm").firstChild.textContent = `${f[4]} / ${f[5]} / ${f[6]}`;
        $("dy").textContent = f[7];
        $("dc").textContent = "Written by " + f[2] + ". 著者";
        const w = $("watch");
        w.href = "https://openlibrary.org/search?q=" + encodeURIComponent(f[1] + " " + f[2]);
        w.target = "_blank";
        const im = $("pimg");
        im.setAttribute("href", ART[mod(T, 12)].cover);
        im.setAttribute("x", 0);
        im.setAttribute("y", 0);
        im.setAttribute("width", 474);
        im.setAttribute("height", 900);
        cEls.forEach(c => c.setAttribute("r", 0));
        const r = coverRect();
        det.style.display = "grid";
        const dur = RM ? 1 : 1050;
        det.animate([{ clipPath: clipFrom(r) }, { clipPath: "inset(0 round 0)" }], { duration: dur, easing: "cubic-bezier(.76,0,.18,1)", fill: "both" });
        const lines = [...det.querySelectorAll(".dl .mask>*")];
        lines.forEach((l, i) => l.animate([{ transform: "translateY(110%)" }, { transform: "translateY(0)" }], { duration: RM ? 1 : 900, delay: RM ? 0 : 620 + i * 75, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" }));
        inkT = performance.now() + (RM ? -5000 : 520);
    }

    function closeDetail() {
        if (!detailOpen)
            return;
        detailOpen = false;
        const r = coverRect();
        det.getAnimations().forEach(a => a.cancel());
        const a = det.animate([{ clipPath: "inset(0 round 0)" }, { clipPath: clipFrom(r) }], { duration: RM ? 1 : 850, easing: "cubic-bezier(.76,0,.18,1)", fill: "both" });
        a.onfinish = () => {
            det.style.display = "none";
            det.getAnimations().forEach(x => x.cancel());
            det.querySelectorAll(".dl .mask>*").forEach(l => l.getAnimations().forEach(x => x.cancel()));
        };
    }
    $("close").onclick = closeDetail;

    // ---------- Input ----------
    const shelf = $("shelf"), ptr = {};
    shelf.addEventListener("pointerdown", e => {
        drag = { x: e.clientX, T0: T };
        moved = false;
        shelf.setPointerCapture(e.pointerId);
    });
    shelf.addEventListener("pointermove", e => {
        if (drag && !detailOpen) {
            const dx = e.clientX - drag.x;
            if (Math.abs(dx) > 5)
                moved = true;
            if (moved)
                T = drag.T0 - dx / (ws + gap);
        }
    });
    shelf.addEventListener("pointerup", e => {
        const was = moved;
        drag = null;
        if (was) {
            T = Math.round(T);
            return;
        }
        if (detailOpen)
            return;
        const t = document.elementFromPoint(e.clientX, e.clientY), te = t && t.closest && t.closest(".tape");
        if (!te)
            return;
        const v = +te.dataset.v, r = rel(v, s);
        if (Math.abs(r) < .5 && Math.abs(T - s) < .3)
            openDetail();
        else
            T = Math.round(T + r);
    });
    addEventListener("pointermove", e => {
        mx = e.clientX;
        my = e.clientY;
        const el = document.elementFromPoint(mx, my);
        const c = $("cur");
        const btn = el && el.closest("a,button,.tl");
        const te = el && el.closest && el.closest(".tape");
        const on = onCover();
        c.className = "cur" + (detailOpen ? "" : (btn ? " btn" : on ? " open" : te ? " spine" : "")) + (detailOpen && btn ? " btn" : "");
        hov = !detailOpen && te && !on ? +te.dataset.v : -1;
    });

    function onCover() {
        return !detailOpen && Math.abs(T - s) < .3 && Math.abs(mx - W / 2) < .55 * d && Math.abs(my - cyy) < .55 * H;
    }
    addEventListener("keydown", e => {
        if (e.key == "Escape")
            closeDetail();
        else if (detailOpen)
            return;
        else if (e.key == "ArrowLeft")
            T = Math.round(T) - 1;
        else if (e.key == "ArrowRight")
            T = Math.round(T) + 1;
        else if (e.key == "Enter")
            openDetail();
    });
    $("prev").onclick = () => T = Math.round(T) - 1;
    $("next").onclick = () => T = Math.round(T) + 1;
    addEventListener("wheel", e => {
        if (detailOpen)
            return;
        const dl = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        T += dl / (ws + gap) * .5;
        clearTimeout(wheelT);
        wheelT = setTimeout(() => T = Math.round(T), 160);
    }, { passive: true });
    tl.addEventListener("click", e => {
        const r = tl.getBoundingClientRect(), y = Y0 + Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * SP;
        let best = 0, bd = 1e9;
        F.forEach((f, i) => {
            const dd = Math.abs(f[4] - y);
            if (dd < bd) {
                bd = dd;
                best = i;
            }
        });
        let diff = mod(best - mod(Math.round(T), 12), 12);
        if (diff > 6)
            diff -= 12;
        T = Math.round(T) + diff;
    });

    // ---------- Main loop ----------
    const dotEl = $("dot"), ring = $("ring"), cur = $("cur");
    let last = performance.now();

    function frame(now) {
        const dt = Math.min(.05, (now - last) / 1000);
        last = now;
        const k = drag && moved ? 18 : 5.2;
        s = RM ? T : s + (T - s) * (1 - Math.exp(-k * dt));
        if (Math.abs(s) > 4 * 12) {
            const sh = Math.round(s / 12) * 12;
            s -= sh;
            T -= sh;
        }
        const sr = shelf.getBoundingClientRect();
        cyy = sr.top + sr.height / 2;
        const on = onCover();
        const ty = on ? (mx - W / 2) / (.55 * d) * 8 : (mx - W / 2) / W * 4, tx = on ? -(my - cyy) / (H / 2) * 5 : 0;
        const ek = 1 - Math.exp(-7 * dt);
        tiltY += (ty - tiltY) * ek;
        tiltX += (tx - tiltX) * ek;
        const ai = mod(Math.round(s), 12);
        if (ai !== active)
            setActive(ai, sgn(T - s) || 1);
        tapes.forEach(t => {
            const v = +t.el.dataset.v, r = rel(v, s), o = ss(Math.max(0, 1 - Math.abs(r)));
            t.lift += ((v === hov && Math.abs(r) > .5 ? 1 : 0) - t.lift) * (RM ? 1 : 1 - Math.exp(-12 * dt));
            const uu = Fa(r);
            if (Math.abs(uu) > U * 1.95) {
                t.el.style.display = "none";
                return;
            }
            t.el.style.display = "";
            const sc = scl(uu), kk = 1 / sc, z = P * (1 - kk) + o * H * .1, x = xsc(uu) * kk, y = (H * .5 * (1 - sc) * .42 + o * H * .012 - t.lift * H * .05) * kk;
            const ry = sgn(uu) * Math.min(1, Math.abs(uu) / U) * 26 * (1 - o) - 90 * o + tiltY * o;
            t.el.style.transform = `translate3d(${x}px,${y}px,${z}px) rotateX(${tiltX * o}deg) rotateY(${ry}deg)`;
            t.el.style.zIndex = Math.round(3000 + z);
            t.sp.style.setProperty("--shade", Math.min(.6, o * .55 + (1 - sc) * .32));
            t.cv.style.setProperty("--shade", (1 - o) * .82);
        });
        // play ring
        ring.style.left = W / 2 - d / 2 - 6 + "px";
        ring.style.top = cyy + .36 * H - 21 + "px";
        ring.style.transform = `scale(${detailOpen ? 0 : ss(Math.max(0, 1 - Math.abs(T - s) * 3))})`;
        // timeline
        const i0 = Math.floor(s), fr = s - i0, a = F[mod(i0, 12)][4], b = F[mod(i0 + 1, 12)][4];
        let yr = mod(i0, 12) == 11 ? (fr < .5 ? a : b) : a + (b - a) * fr;
        if (Math.abs(yr - tyear) > 6 || RM)
            tyear = yr;
        else
            tyear += (yr - tyear) * (1 - Math.exp(-14 * dt));
        dotEl.style.left = (tyear - Y0) / SP * 100 + "%";
        // cursor
        cx += (mx - cx) * (1 - Math.exp(-16 * dt));
        cursorY += (my - cursorY) * (1 - Math.exp(-16 * dt));
        cur.style.transform = `translate(${cx}px,${cursorY}px)`;
        // ink
        if (detailOpen) {
            cEls.forEach((c, i) => {
                const p = Math.max(0, Math.min(1, (now - inkT - circles[i][2]) / 1250));
                c.setAttribute("r", 720 * (1 - Math.pow(1 - p, 3)));
            });
        }
        requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
})();
