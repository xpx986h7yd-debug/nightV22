import React, { useState, useEffect } from "react";

export default function NightVisionSite() {
  return (
    <div className=\"w-full min-h-screen bg-black text-white font-cinzel tracking-wide antialiased\">
      <Header />
      <div className=\"pt-20\" />
      <BannerStrip />
      <HeroSection />
      <SolutionsSection />
      <AvantagesSection />
      <GalerieSection />
      <ContactSection />
      <FooterSection />
    </div>
  );
}

function Header() {
  return (
    <header className=\"nv-header fixed inset-x-0 top-0 z-50\">
      <div className=\"mx-auto flex max-w-7xl items-center justify-between px-6 py-4\">
        <div className=\"flex items-center gap-3\">
          <img
            src=\"/assets/nightvision/nightvision_logo_red_dark.png\"
            alt=\"Night Vision Logo\"
            className=\"h-7 w-7 rounded halo-sync\"
          />
          <span className=\"tracking-widest text-xs md:text-sm\">
            NIGHT VISION
          </span>
        </div>

        <nav className=\"hidden items-center gap-8 md:flex text-[10px] md:text-xs text-neutral-300\">
          <a href=\"#solutions\" className=\"hover:text-white\">SOLUTIONS</a>
          <a href=\"#avantages\" className=\"hover:text-white\">AVANTAGES</a>
          <a href=\"#galerie\" className=\"hover:text-white\">GALERIE</a>
          <a href=\"#contact\" className=\"hover:text-white\">CONTACT</a>
        </nav>

        <a
          href=\"#contact\"
          className=\"halo-sync rounded-xl bg-[#CC1010] px-3 py-2 text-[10px] md:text-xs text-white\">
          ÉQUIPER MON CLUB
        </a>
      </div>
    </header>
  );
}

function BannerStrip() {
  return (
    <div className=\"relative w-full h-[180px] overflow-hidden\">
      <img
        src=\"/assets/nightvision/hero_banner.jpg\"
        alt=\"Night Vision Banner\"
        className=\"h-full w-full object-cover opacity-90\"
      />
      <div className=\"absolute inset-0 bg-gradient-to-b from-[#CC1010]/40 via-transparent to-black/90\" />
      <div className=\"absolute bottom-0 left-0 right-0 h-[80px] bg-[radial-gradient(circle_at_center,rgba(204,16,16,0.8)_0%,rgba(204,16,16,0.4)_35%,transparent_85%)] blur-2xl\" />
    </div>
  );
}

function HeroSection() {
  return (
    <section className=\"relative z-10 py-16 text-center\">
      <h1 className=\"title-halo bg-gradient-to-r from-[#CC1010] to-[#ff3b3b] bg-clip-text text-4xl md:text-6xl font-bold text-transparent leading-tight\">
        DISTRIBUTEURS AUTOMATIQUES DE LUNETTES
      </h1>
      <p className=\"mt-4 text-2xl md:text-4xl text-neutral-300\">
        POUR CLUBS, BARS ET FESTIVALS
      </p>
    </section>
  );
}

function SolutionsSection() {
  const solutions = [
    {
      img: \"/assets/nightvision/club_condition.jpg\",
      title: \"CLUBS\",
      desc: \"IMPACT VISUEL, CAPACITÉ HAUTE, INTÉGRATION PREMIUM EN SALLE.\",
      cta: \"ÉQUIPER MON CLUB\",
    },
    {
      img: \"/assets/nightvision/bar_condition.jpg\",
      title: \"PETITS CLUBS / BARS\",
      desc: \"FORMAT COMPACT, LUMIÈRE ROUGE DISTINCTIVE, LOOK LUXE MÊME EN ESPACE RÉDUIT.\",
      cta: \"ÉQUIPER MON CLUB\",
    },
    {
      img: \"/assets/nightvision/festival_condition.jpg\",
      title: \"FESTIVALS\",
      desc: \"ROBUSTE, MOBILE, PRÊT À TENIR TOUTE LA NUIT EN EXTÉRIEUR.\",
      cta: \"ÉQUIPER MON FESTIVAL\",
    },
  ];

  return (
    <section id=\"solutions\" className=\"mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 pb-24 md:grid-cols-3\">
      {solutions.map(({ img, title, desc, cta }) => (
        <div key={title} className=\"card rounded-2xl overflow-hidden hover:shadow-[0_0_45px_rgba(204,16,16,0.4)] transition-all flex flex-col\">
          <div
            className=\"h-60 w-full bg-cover bg-center\"
            style={{ backgroundImage: \`url(\${img})\` }}
          />
          <div className=\"p-6 text-center flex flex-col flex-1\">
            <h3 className=\"text-xl md:text-2xl text-[#CC1010] mb-2\">{title}</h3>
            <p className=\"text-neutral-300 text-[11px] md:text-sm mb-6 normal-case\">{desc}</p>
            <a href=\"#contact\" className=\"halo-sync inline-block rounded-lg bg-[#CC1010] px-6 py-2 text-white mt-auto text-[10px] md:text-xs\">
              {cta}
            </a>
          </div>
        </div>
      ))}
    </section>
  );
}

function AvantagesSection() {
  const avantages = [
    {
      title: \"INSTALLATION SUR-MESURE ET CLÉ EN MAIN\",
      desc: \"AUCUNE CONTRAINTE — NOUS GÉRONS TOUT.\",
    },
    {
      title: \"PAIEMENT SANS CONTACT\",
      desc: \"RAPIDE, SÛR ET INTUITIF POUR VOS CLIENTS.\",
    },
    {
      title: \"REVENU SUPPLÉMENTAIRE\",
      desc: \"UN FLUX COMPLÉMENTAIRE ET RÉGULIER.\",
    },
    {
      title: \"MEILLEURE EXPÉRIENCE CLIENT\",
      desc: \"SERVICE PRATIQUE ET PREMIUM, SANS RUPTURE.\",
    },
  ];

  return (
    <section id=\"avantages\" className=\"mx-auto max-w-7xl px-6 pb-16 text-center\">
      <h2 className=\"title-halo text-3xl mb-10\">AVANTAGES</h2>
      <div className=\"grid grid-cols-1 md:grid-cols-4 gap-6\">
        {avantages.map(({ title, desc }) => (
          <div key={title} className=\"card rounded-2xl p-8 hover:shadow-[0_0_45px_rgba(204,16,16,0.35)] text-center\">
            <h3 className=\"halo-sync text-[#CC1010] text-sm md:text-base mb-3 leading-tight\">{title}</h3>
            <p className=\"text-neutral-300 text-[10px] md:text-sm leading-relaxed normal-case\">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function GalerieSection() {
  return (
    <section id=\"galerie\" className=\"mx-auto max-w-7xl px-6 py-16\">
      <h2 className=\"title-halo text-center text-3xl mb-8\">GALERIE</h2>
      <p className=\"text-center text-neutral-400 mb-12 text-xs md:text-sm\">
        NIGHT VISION — IMMERSION LIVE
      </p>
      <ImmersionLive />
    </section>
  );
}

function ImmersionLive() {
  const frames = [
    \"/assets/nightvision/frame1_club_indoor.jpg\",
    \"/assets/nightvision/frame2_festival_led.jpg\",
    \"/assets/nightvision/club_condition.jpg\",
    \"/assets/nightvision/bar_condition.jpg\",
    \"/assets/nightvision/festival_condition.jpg\",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % frames.length);
    }, 2000);
    return () => clearInterval(id);
  }, [frames.length]);

  return (
    <div className=\"rounded-2xl overflow-hidden border border-neutral-800 bg-black/40 p-4\">
      <div className=\"relative w-full overflow-hidden rounded-xl border border-neutral-800 group hover:shadow-[0_0_60px_rgba(204,16,16,0.55)] hover:border-[#CC1010]/60 transition-all duration-700\">
        <div
          className=\"w-full aspect-video bg-center bg-cover transition-all duration-700 group-hover:scale-[1.03] group-hover:brightness-110\"
          style={{ backgroundImage: \`url(\${frames[index]})\` }}
        />
        <div className=\"absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 flex flex-col items-center text-center\">
          <span className=\"text-[#CC1010] text-base md:text-lg font-bold tracking-[0.3em] drop-shadow-[0_0_20px_rgba(204,16,16,0.6)]\">
            NIGHT VISION
          </span>
          <span className=\"text-[8px] md:text-[10px] text-neutral-300 tracking-widest mt-2\">
            LUMIÈRE ROUGE · EXPÉRIENCE PREMIUM
          </span>
        </div>
      </div>
    </div>
  );
}

function ContactSection() {
  return (
    <section id=\"contact\" className=\"mx-auto max-w-3xl px-6 py-20 text-center\">
      <h2 className=\"title-halo text-3xl mb-6\">DEMANDER UNE INSTALLATION</h2>
      <p className=\"text-neutral-300 mb-10 text-xs md:text-sm normal-case\">
        REJOIGNEZ LES LIEUX ÉQUIPÉS NIGHT VISION ET OFFREZ À VOS CLIENTS UNE EXPÉRIENCE UNIQUE.
      </p>
      <InstallForm />
    </section>
  );
}

function InstallForm() {
  const [sent, setSent] = React.useState(false);
  const [err, setErr] = React.useState("");
  const [phoneError, setPhoneError] = React.useState("");

  function validatePhone(value) {
    if (!value) return true;
    const regex = /^\+?[0-9\s\-().]{6,20}$/;
    return regex.test(value);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErr("");
    setPhoneError("");

    const tel = e.target.Telephone.value;
    if (!validatePhone(tel)) {
      setPhoneError("Format de téléphone invalide (ex: +33 6 12 34 56 78)");
      return;
    }

    try {
      const form = e.currentTarget;
      const data = new FormData(form);
      await fetch("/", { method: "POST", body: data });
      setSent(true);
      form.reset();
    } catch {
      setErr("Problème lors de l'envoi. Réessaie.");
    }
  }

  if (sent) {
    return (
      <div className=\"rounded-2xl border border-neutral-800 bg-neutral-950 p-8\">
        <p className=\"text-[#CC1010]\">✔ DEMANDE ENVOYÉE</p>
        <p className=\"mt-2 text-neutral-300 text-[11px] md:text-sm normal-case\">
          Merci ! Tu recevras un email de confirmation si activé sur Netlify.
        </p>
      </div>
    );
  }

  return (
    <form
      name=\"installation\"
      method=\"POST\"
      data-netlify=\"true\"
      netlify-honeypot=\"_gotcha\"
      onSubmit={handleSubmit}
      className=\"grid grid-cols-1 gap-4 text-left md:grid-cols-2\">
      <input type=\"hidden\" name=\"form-name\" value=\"installation\" />
      <p className=\"hidden\">
        <label>Ne pas remplir: <input name=\"_gotcha\" /></label>
      </p>

      <input
        name=\"Etablissement\"
        placeholder=\"Nom de l’établissement\"
        required
        className=\"col-span-2 rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 focus:border-[#CC1010]\"
      />

      <select
        name=\"Type\"
        className=\"rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 focus:border-[#CC1010]\"
      >
        <option>CLUB</option>
        <option>BAR / PETIT CLUB</option>
        <option>FESTIVAL</option>
      </select>

      <input
        name=\"Ville\"
        placeholder=\"Ville\"
        required
        className=\"rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 focus:border-[#CC1010]\"
      />

      <input
        name=\"Capacite\"
        placeholder=\"Capacité (nombre de places)\"
        required
        className=\"rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 focus:border-[#CC1010]\"
      />

      <input
        name=\"Telephone\"
        type=\"tel\"
        placeholder=\"Numéro de téléphone (ex: +33 6 12 34 56 78)\"
        className={\`rounded-xl bg-neutral-950 px-4 py-3 focus:border-[#CC1010] \${phoneError ? "border-red-500 ring-2 ring-red-500/50 shadow-[0_0_16px_rgba(204,16,16,0.45)]" : "border-neutral-800"}\`}
        aria-invalid={Boolean(phoneError)}
        aria-describedby={phoneError ? "tel-error" : undefined}
      />
      {phoneError && (
        <p id=\"tel-error\" className=\"col-span-2 text-red-400 text-xs md:text-sm\">{phoneError}</p>
      )}

      <input
        name=\"Email\"
        type=\"email\"
        placeholder=\"Email\"
        required
        className=\"rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 focus:border-[#CC1010]\"
      />

      <textarea
        name=\"Message\"
        placeholder=\"Votre message\"
        rows={4}
        className=\"col-span-2 rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 focus:border-[#CC1010] normal-case\"
      />

      <div className=\"col-span-2 mt-4 text-center\">
        <button
          type=\"submit\"
          className=\"halo-sync rounded-xl bg-[#CC1010] px-6 py-3 text-white text-xs md:text-sm\">
          ENVOYER MA DEMANDE
        </button>
        {err && (
          <p className=\"mt-3 text-xs md:text-sm text-red-400\">{err}</p>
        )}
      </div>
    </form>
  );
}

function FooterSection() {
  return (
    <footer className=\"border-t border-neutral-900 bg-black py-10 text-center text-[10px] md:text-xs text-neutral-400 tracking-widest\">
      CONTACT@NIGHTVISION.FR · MENTIONS LÉGALES · © NIGHT VISION
    </footer>
  );
}
