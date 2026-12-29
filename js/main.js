"use strict";
/** Fethi Şahan Hafriyat, sayfa etkileşimleri. Derlemek için: npm run build */
{
    const WHATSAPP = "905305649979";
    const bul = (id) => {
        const oge = document.getElementById(id);
        if (!oge)
            throw new Error(`#${id} bulunamadı`);
        return oge;
    };
    const hepsi = (secici, kok = document) => Array.from(kok.querySelectorAll(secici));
    document.documentElement.classList.add("js");
    /* Mobil menü */
    const menuKur = () => {
        const menu = bul("menu");
        const dugme = bul("menuDugme");
        const ikon = dugme.querySelector("use");
        const ayarla = (acik) => {
            menu.classList.toggle("acik-menu", acik);
            dugme.setAttribute("aria-expanded", String(acik));
            dugme.setAttribute("aria-label", acik ? "Menüyü kapat" : "Menüyü aç");
            ikon?.setAttribute("href", acik ? "#i-x" : "#i-menu");
        };
        dugme.addEventListener("click", () => ayarla(!menu.classList.contains("acik-menu")));
        menu.addEventListener("click", (e) => {
            if (e.target.closest("a"))
                ayarla(false);
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && menu.classList.contains("acik-menu")) {
                ayarla(false);
                dugme.focus();
            }
        });
        /* Görünen bölümü menüde işaretle */
        const linkler = hepsi("a", menu);
        const izleyici = new IntersectionObserver((girdiler) => {
            for (const { isIntersecting, target } of girdiler) {
                linkler
                    .find((l) => l.hash === `#${target.id}`)
                    ?.classList.toggle("burada", isIntersecting);
            }
        }, { rootMargin: "-45% 0px -50% 0px" });
        hepsi("section[id]").forEach((b) => izleyici.observe(b));
    };
    /* Gaziantep saati */
    const saatKur = () => {
        const cubuklar = hepsi("i", bul("gun"));
        const deger = bul("saatDeger");
        const bicim = new Intl.DateTimeFormat("tr-TR", {
            hour: "2-digit",
            minute: "2-digit",
            hourCycle: "h23",
            timeZone: "Europe/Istanbul",
        });
        const guncelle = () => {
            const metin = bicim.format(new Date());
            const saat = Number.parseInt(metin, 10);
            deger.textContent = metin;
            deger.dateTime = metin;
            cubuklar.forEach((c, i) => c.classList.toggle("simdi", i === saat));
        };
        guncelle();
        bul("saat").hidden = false;
        window.setInterval(guncelle, 10000);
    };
    /* Hizmet sekmeleri */
    const sekmeKur = () => {
        const sekmeler = hepsi("[role=tab]", bul("hizmet"));
        const sec = (sira, odak = false) => {
            sekmeler.forEach((s, i) => {
                const secili = i === sira;
                s.setAttribute("aria-selected", String(secili));
                s.tabIndex = secili ? 0 : -1;
                bul(s.getAttribute("aria-controls") ?? "").hidden = !secili;
            });
            const secilen = sekmeler[sira];
            const liste = secilen?.parentElement;
            if (!secilen || !liste)
                return;
            liste.scrollTo({ left: secilen.offsetLeft - liste.offsetLeft - 20, behavior: "smooth" });
            if (odak)
                secilen.focus({ preventScroll: true });
        };
        sekmeler.forEach((s, i) => {
            s.addEventListener("click", () => sec(i));
            s.addEventListener("keydown", (e) => {
                const son = sekmeler.length - 1;
                const hedef = {
                    ArrowDown: i === son ? 0 : i + 1,
                    ArrowRight: i === son ? 0 : i + 1,
                    ArrowUp: i === 0 ? son : i - 1,
                    ArrowLeft: i === 0 ? son : i - 1,
                    Home: 0,
                    End: son,
                };
                const yeni = hedef[e.key];
                if (yeni === undefined)
                    return;
                e.preventDefault();
                sec(yeni, true);
            });
        });
        sec(0);
    };
    /* Galeri şeridi ve büyük görünüm */
    const galeriKur = () => {
        const serit = bul("serit");
        const kaydir = (yon) => serit.scrollBy({ left: yon * serit.clientWidth * 0.7, behavior: "smooth" });
        bul("galGeri").addEventListener("click", () => kaydir(-1));
        bul("galIleri").addEventListener("click", () => kaydir(1));
        const kareler = hepsi(".kare", serit);
        const pencere = bul("buyutec");
        const foto = bul("buyukFoto");
        const yazi = bul("buyukYazi");
        let sira = 0;
        const goster = (yeni) => {
            sira = (yeni + kareler.length) % kareler.length;
            const kare = kareler[sira];
            if (!kare)
                return;
            const metin = kare.textContent?.trim() ?? "";
            foto.src = kare.dataset.buyuk ?? "";
            foto.alt = metin;
            yazi.textContent = `${metin} (${sira + 1}/${kareler.length})`;
        };
        kareler.forEach((k, i) => k.addEventListener("click", () => {
            goster(i);
            pencere.showModal();
        }));
        bul("bGeri").addEventListener("click", () => goster(sira - 1));
        bul("bIleri").addEventListener("click", () => goster(sira + 1));
        bul("bKapat").addEventListener("click", () => pencere.close());
        foto.addEventListener("click", () => pencere.close());
        pencere.addEventListener("keydown", (e) => {
            if (e.key === "ArrowLeft")
                goster(sira - 1);
            if (e.key === "ArrowRight")
                goster(sira + 1);
        });
        pencere.addEventListener("close", () => kareler[sira]?.focus());
    };
    /* WhatsApp mesajı. Sunucuya hiçbir şey gönderilmez. */
    const mesajKur = () => {
        const is = bul("fIs");
        const yer = bul("fYer");
        const not = bul("fNot");
        const onizleme = bul("fOnizleme");
        const gonder = bul("fGonder");
        const metinYap = (m) => ["Merhaba, bir iş için bilgi almak istiyorum.", `İş: ${m.is}`, m.yer && `Yer: ${m.yer}`, m.not && `Not: ${m.not}`]
            .filter(Boolean)
            .join("\n");
        const guncelle = () => {
            const metin = metinYap({ is: is.value, yer: yer.value.trim(), not: not.value.trim() });
            onizleme.textContent = metin;
            gonder.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(metin)}`;
        };
        const form = bul("mesajForm");
        form.addEventListener("input", guncelle);
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            gonder.click();
        });
        guncelle();
    };
    bul("yil").textContent = String(new Date().getFullYear());
    for (const kur of [menuKur, saatKur, sekmeKur, galeriKur, mesajKur]) {
        try {
            kur();
        }
        catch (hata) {
            console.error(hata);
        }
    }
}
