
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Nikmati cita rasa autentik dari berbagai daerah di Indonesia di Nusantara Taste.">
    <title>Kuliner Nusantara | Eksplorasi Cita Rasa Indonesia</title>
    <link rel="stylesheet" href="style.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>
    <header>
        <nav class="navbar">
            <div class="logo">
                <img src="web_kuliner-Assets/f3fc9f7d-7703-49aa-bcf6-838a64b4d779.png" alt="Logo Nusantara Taste">
                <h2>Nusantara Taste</h2>
            </div>
            <ul class="nav-menu">
                <li><a href="#home">Beranda</a></li>
                <li><a href="#about">Tentang Kami</a></li>
                <li><a href="#menu">Menu Makanan</a></li>
                <li><a href="#gallery">Galeri</a></li>
                <li><a href="#contact">Kontak</a></li>
            </ul>
            <button class="hamburger" type="button" aria-label="Buka menu" aria-expanded="false">&#9776;</button>
        </nav>
    </header>

    <section class="hero" id="home">
        <div class="hero-content">
            <div class="hero-text">
                <h1>
                    Nikmati Kekayaan
                    <br>
                    Rasa Nusantara
                </h1>
                <p>
                    Menghadirkan cita rasa autentik Indonesia
                    dengan bahan pilihan dan resep warisan budaya.
                </p>
                <div class="hero-button">
                    <a href="#menu" class="btn primary">Lihat Menu</a>
                    <a href="#contact" class="btn secondary">Pesan Sekarang</a>
                </div>
            </div>
            <div class="hero-image" aria-hidden="true"></div>
        </div>
    </section>

    <section class="about" id="about">
        <div class="about-image">
            <img src="web_kuliner-Assets/ChatGPT%20Image%20Aug%2027,%202026,%2010_18_19%20AM.png" alt="Suasana kuliner Nusantara">
        </div>
        <div class="about-text">
            <h2>Tentang Kami</h2>
            <p>
               Kuliner Nusantara adalah restoran yang menghadirkan
               pengalaman menikmati makanan tradisional Indonesia
               dengan sentuhan modern.
            </p>
            <p>
                Kami menggunakan bahan alami berkualitas serta
                mempertahankan filosofi rasa asli dari setiap
                daerah Indonesia.
            </p>
            <div class="about-card">
                <h3>100% Bahan Lokal</h3>
                <p>Menggunakan bahan segar pilihan terbaik</p>
            </div>
        </div>
    </section>

    <section class="menu" id="menu">
        <h2 class="title">Menu Favorit Indonesia</h2>
        <div class="food-container">
            <div class="food-card">
                <img src="web_kuliner-Assets/rendang.jpg" alt="Rendang Minangkabau">
                <h3>Rendang</h3>
                <p>Daging sapi empuk dengan rempah khas Minangkabau.</p>
                <div class="food-card-footer">
                    <h4>Rp45.000</h4>
                    <button type="button">Pesan</button>
                </div>
            </div>
            <div class="food-card">
                <img src="web_kuliner-Assets/sate%20madura.jpg" alt="Sate Madura">
                <h3>Sate Madura</h3>
                <p>Sate ayam dengan bumbu kacang khas Indonesia.</p>
                <div class="food-card-footer">
                    <h4>Rp30.000</h4>
                    <button type="button">Pesan</button>
                </div>
            </div>
            <div class="food-card">
                <img src="web_kuliner-Assets/nasi%20liwet.jpg" alt="Nasi Liwet">
                <h3>Nasi Liwet</h3>
                <p>Nasi gurih tradisional dengan lauk lengkap.</p>
                <div class="food-card-footer">
                    <h4>Rp35.000</h4>
                    <button type="button">Pesan</button>
                </div>
            </div>
            <div class="food-card">
                <img src="web_kuliner-Assets/gudeg-jogja.jpg" alt="Gudeg Jogja">
                <h3>Gudeg Jogja</h3>
                <p>Olahan nangka muda khas Yogyakarta.</p>
                <div class="food-card-footer">
                    <h4>Rp40.000</h4>
                    <button type="button">Pesan</button>
                </div>
            </div>
            <div class="food-card">
                <img src="web_kuliner-Assets/Soto%20Lamongan%2BKoya.jpg" alt="Soto Lamongan">
                <h3>Soto Lamongan</h3>
                <p>Soto ayam dengan kuah rempah khas Jawa.</p>
                <div class="food-card-footer">
                    <h4>Rp25.000</h4>
                    <button type="button">Pesan</button>
                </div>
            </div>
            <div class="food-card">
                <img src="web_kuliner-Assets/ayam%20betutu-bali.jpg" alt="Ayam Betutu Bali">
                <h3>Ayam Betutu Bali</h3>
                <p>Ayam khas Bali dengan bumbu rempah lengkap.</p>
                <div class="food-card-footer">
                    <h4>Rp50.000</h4>
                    <button type="button">Pesan</button>
                </div>
            </div>
        </div>
    </section>

    <section class="gallery" id="gallery">
        <h2 class="title">Galeri Kuliner</h2>
        <div class="gallery-container">
            <img src="web_kuliner-Assets/ChatGPT%20Image%20Aug%2027,%202026,%2010_18_19%20AM.png" alt="Galeri makanan Nusantara">
            <img src="web_kuliner-Assets/suasana_restoran_2.jpg" alt="Suasana restoran">
            <img src="web_kuliner-Assets/suasana_restoran_3.jpg" alt="Suasana restoran">
            <img src="web_kuliner-Assets/suasana_restoran_4.jpg" alt="Suasana restoran">
        </div>
    </section>

    <section class="testimonial" id="testimonial">
        <h2 class="title">Apa Kata Pelanggan</h2>
        <div class="testimonial-container">
            <div class="test-card">
                <h3>Andi Cobra</h3>
                <p class="rating" aria-label="5 dari 5 bintang">&#11088;&#11088;&#11088;&#11088;&#11088;</p>
                <p>"Rasa makanan autentik dan tempat sangat nyaman."</p>
            </div>
            <div class="test-card">
                <h3>Sinta</h3>
                <p class="rating" aria-label="5 dari 5 bintang">&#11088;&#11088;&#11088;&#11088;&#11088;</p>
                <p>"Pelayanan profesional dan makanan sangat lezat."</p>
            </div>
        </div>
    </section>

    <footer id="contact">
        <div class="footer-container">
            <div>
                <h2>Nusantara Taste</h2>
                <p>Eksplorasi cita rasa Indonesia.</p>
            </div>
            <div>
                <h3>Kontak</h3>
                <p>&#128205; Jakarta, Indonesia</p>
                <p>&#128222; 0812-3456-789</p>
                <p>&#9993; info@nusantarataste.com</p>
            </div>
            <div>
                <h3>Social Media</h3>
                <div class="social-links">
                    <p class="social-link">
                        <img src="web_kuliner-Assets/square-instagram-brands-solid-full.svg" alt="">
                        <span>Instagram</span>
                    </p>
                    <p class="social-link">
                        <img src="web_kuliner-Assets/square-facebook-brands-solid-full.svg" alt="">
                        <span>Facebook</span>
                    </p>
                    <p class="social-link">
                        <img src="web_kuliner-Assets/tiktok-brands-solid-full.svg" alt="">
                        <span>TikTok</span>
                    </p>
                </div>
            </div>
        </div>
        <p class="copyright">&copy; 2026 Kuliner Indonesia</p>
    </footer>

    <script src="script.js"></script>
</body>
</html>

const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector(".nav-menu");
const navLinks = menu.querySelectorAll('a[href^="#"]');

function setActiveNavLink(hash) {
  navLinks.forEach(link => {
    const isActive = link.hash === hash;
    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

hamburger.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("active");
  hamburger.setAttribute("aria-expanded", isOpen);
  hamburger.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    const target = document.getElementById(this.hash.slice(1));
    if (!target) return;

    e.preventDefault();
    setActiveNavLink(this.hash);
    target.scrollIntoView({ behavior: "smooth" });

    if (this.closest(".nav-menu")) {
      menu.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");
      hamburger.setAttribute("aria-label", "Buka menu");
    }
  });
});

if (window.location.hash) {
  setActiveNavLink(window.location.hash);
}

:root {
  color-scheme: light;
  --color-page: #e8dcc8;
  --color-surface: #fffaf1;
  --color-surface-muted: #ddd0bc;
  --color-nav: #e8dcc8;
  --color-primary: #5c3a21;
  --color-primary-dark: #3e2615;
  --color-accent: #d4af37;
  --color-accent-dark: #b28d20;
  --color-text: #1a1a1a;
  --color-text-muted: #6b4a32;
  --color-on-dark: #fffaf1;
  --color-border: #8c6244;
  --shadow-card: 0 12px 32px rgba(62, 38, 21, 0.14);
  --color-card-hover: #f0dfc4;
  --radius-card: 1.25rem;
  --content-width: 1180px;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 120px;
}

body {
  overflow-x: hidden;
  background: var(--color-page);
  color: var(--color-text);
  font-family: "Poppins", sans-serif;
  line-height: 1.7;
}

img {
  display: block;
  max-width: 100%;
}

button,
a {
  font: inherit;
}

a:focus-visible,
button:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 4px;
}

/* Navigation */
header {
  position: fixed;
  z-index: 1000;
  inset: 0 0 auto;
  width: 100%;
}

.navbar {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: min(var(--content-width), calc(100% - 3rem));
  min-height: 76px;
  margin: 1rem auto;
  padding: 0.65rem 1.5rem;
  border: 1px solid rgba(255, 253, 248, 0.72);
  border-radius: 1rem;
  background: var(--color-nav);
  box-shadow: 0 8px 26px rgba(41, 42, 36, 0.1);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: var(--color-primary-dark);
}

.logo img {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  object-fit: cover;
}

.logo h2 {
  font-size: 1.1rem;
  line-height: 1.2;
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  list-style: none;
}

.nav-menu a {
  display: block;
  padding: 0.55rem 0.8rem;
  border-radius: 0.65rem;
  color: var(--color-text-muted);
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 180ms ease, color 180ms ease;
}

.nav-menu a:hover {
  background: var(--color-surface-muted);
  color: var(--color-primary-dark);
}

.nav-menu a.active {
  background: var(--color-primary);
  color: var(--color-on-dark);
}

.nav-menu a.active:hover {
  background: var(--color-primary-dark);
  color: var(--color-on-dark);
}

.hamburger {
  display: none;
  padding: 0.4rem 0.6rem;
  border: 0;
  border-radius: 0.6rem;
  background: transparent;
  color: var(--color-primary-dark);
  font-size: 1.7rem;
  line-height: 1;
  cursor: pointer;
}

/* Hero */
.hero {
  display: flex;
  min-height:  min(820px, 100svh);
  align-items: center;
  padding: 9rem max(8%, calc((100% - var(--content-width)) / 2));
  background:
    linear-gradient(90deg, rgba(35, 23, 14, 0.82), rgba(35, 23, 14, 0.2)),
    url("web_kuliner-Assets/ChatGPT%20Image%20Aug%2027,%202026,%2010_18_19%20AM.png")
      center / cover no-repeat;
}

.hero-content {
  width: 100%;
  max-width: var(--content-width);
  margin: 0 auto;
}

.hero-text {
  max-width: 690px;
}

.hero-text h1 {
  color: var(--color-on-dark);
  font-size: clamp(2.6rem, 6vw, 4.5rem);
  line-height: 1.15;
  text-wrap: balance;
}

.hero-text p {
  max-width: 560px;
  margin: 1.25rem 0 1.75rem;
  color: rgba(255, 253, 248, 0.9);
  font-size: clamp(1rem, 2vw, 1.15rem);
}

.hero-button {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}

.btn {
  display: inline-flex;
  min-height: 48px;
  align-items: center;
  justify-content: center;
  padding: 0.7rem 1.4rem;
  border: 2px solid transparent;
  border-radius: 999px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 180ms ease, color 180ms ease, transform 180ms ease;
}

.btn:hover {
  transform: translateY(-2px);
}

.btn.primary {
  background: var(--color-primary);
  color: var(--color-on-dark);
}

.btn.primary:hover {
  background: var(--color-primary-dark);
}

.btn.secondary {
  border-color: rgba(255, 250, 241, 0.85);
  background: rgba(255, 250, 241, 0.08);
  color: var(--color-on-dark);
}

.btn.secondary:hover {
  background: rgba(255, 250, 241, 0.18);
}

/* Shared section layout */
.about,
.menu,
.gallery,
.testimonial {
  padding: clamp(4rem, 8vw, 6.5rem) max(6%, calc((100% - var(--content-width)) / 2));
}

.title {
  margin-bottom: 2.5rem;
  color: var(--color-primary-dark);
  font-size: clamp(1.8rem, 4vw, 2.5rem);
  line-height: 1.25;
  text-align: center;
  text-wrap: balance;
}

/* About */
.about {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(2rem, 6vw, 4.5rem);
}

.about-image img {
  width: 100%;
  max-height: 520px;
  border-radius: var(--radius-card);
  object-fit: cover;
  box-shadow: var(--shadow-card);
}

.about-text h2 {
  color: var(--color-primary-dark);
  font-size: clamp(1.8rem, 4vw, 2.5rem);
  line-height: 1.25;
}

.about-text > p {
  margin-top: 1rem;
  color: var(--color-text-muted);
}

.about-card {
  margin-top: 1.5rem;
  padding: 1.25rem 1.5rem;
  border-left: 4px solid var(--color-accent);
  border-radius: 0 var(--radius-card) var(--radius-card) 0;
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.about-card h3 {
  color: var(--color-primary);
}

.about-card p {
  margin-top: 0.25rem;
  color: var(--color-text-muted);
}

/* Menu */
.menu {
  background: var(--color-surface-muted);
}

.food-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 245px), 1fr));
  gap: 1.5rem;
}

.food-card {
  display: flex;
  min-width: 0;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid rgba(222, 213, 196, 0.7);
  border-radius: var(--radius-card);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
  transition: background-color 200ms ease, border-color 200ms ease, transform 200ms ease, box-shadow 200ms ease;
}

.food-card:hover {
  border-color: var(--color-primary);
  background: var(--color-card-hover);
  transform: translateY(-5px);
  box-shadow: 0 18px 38px rgba(62, 38, 21, 0.22);
}

.food-card img {
  width: 100%;
  height: 210px;
  object-fit: cover;
}

.food-card h3 {
  padding: 1rem 1.2rem 0;
  color: var(--color-primary-dark);
  font-size: 1.1rem;
}

.food-card > p {
  flex: 1;
  padding: 0.35rem 1.2rem 1rem;
  color: var(--color-text-muted);
  font-size: 0.95rem;
}

.food-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.8rem 1.2rem 1.2rem;
}

.food-card-footer h4 {
  color: var(--color-primary);
  font-size: 1.05rem;
}

.food-card button {
  min-height: 40px;
  padding: 0.45rem 1rem;
  border: 0;
  border-radius: 999px;
  background: var(--color-accent);
  color: var(--color-primary-dark);
  font-weight: 600;
  cursor: pointer;
  transition: background-color 180ms ease;
}

.food-card button:hover {
  background: #e2c45d;
}

/* Gallery */
.gallery-container {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.gallery-container img {
  width: 100%;
  height: 230px;
  border-radius: 1rem;
  object-fit: cover;
  transition: transform 200ms ease, box-shadow 200ms ease;
}

.gallery-container img:hover {
  transform: scale(1.025);
  box-shadow: var(--shadow-card);
}

/* Testimonials */
.testimonial {
  background: var(--color-surface-muted);
}

.testimonial-container {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
  max-width: 940px;
  margin: 0 auto;
}

.test-card {
  padding: clamp(1.5rem, 4vw, 2.25rem);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
  transition: transform 200ms ease, box-shadow 200ms ease;
}

.test-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 18px 38px rgba(62, 38, 21, 0.22);
}

.test-card h3 {
  margin-bottom: 0.35rem;
  color: var(--color-primary-dark);
}

.test-card .rating {
  margin-bottom: 0.75rem;
}

/* Footer */
footer {
  padding: 3.5rem max(6%, calc((100% - var(--content-width)) / 2)) 1.5rem;
  background: #1a1a1a;
  color: var(--color-on-dark);
}

.footer-container {
  display: grid;
  grid-template-columns: 1.2fr 1fr 1fr;
  gap: 2rem;
}

.footer-container h2,
.footer-container h3 {
  margin-bottom: 0.65rem;
}

.footer-container p {
  color: rgba(255, 253, 248, 0.78);
}

.social-links {
  display: grid;
  gap: 0.55rem;
}

.social-link {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  transition: color 180ms ease, transform 180ms ease;
}

.social-link img {
  width: 1.25rem;
  height: 1.25rem;
  flex: 0 0 auto;
  object-fit: contain;
  filter: brightness(0) invert(1);
  transition: filter 180ms ease, transform 180ms ease;
}

.social-link:hover {
  color: var(--color-accent);
  transform: translateX(3px);
}

.social-link:hover img {
  filter: brightness(0) saturate(100%) invert(77%) sepia(43%) saturate(565%) hue-rotate(2deg) brightness(91%) contrast(87%);
  transform: scale(1.1);
}

.copyright {
  margin-top: 2.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid rgba(255, 253, 248, 0.2);
  color: rgba(255, 253, 248, 0.72);
  font-size: 0.9rem;
  text-align: center;
}

/* Responsive */
@media (max-width: 900px) {
  .navbar {
    width: calc(100% - 2rem);
    padding-inline: 1rem;
  }

  .hamburger {
    display: block;
  }

  .nav-menu {
    position: absolute;
    top: calc(100% + 0.5rem);
    right: 0;
    display: none;
    width: min(280px, calc(100vw - 2rem));
    flex-direction: column;
    align-items: stretch;
    gap: 0.25rem;
    padding: 0.65rem;
    border: 1px solid var(--color-border);
    border-radius: 1rem;
    background: var(--color-surface);
    box-shadow: var(--shadow-card);
  }

  .nav-menu.active {
    display: flex;
  }

  .nav-menu a {
    padding: 0.7rem 0.85rem;
    font-size: 0.95rem;
  }

  .gallery-container {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .gallery-container img {
    height: 210px;
  }
}

@media (max-width: 680px) {
  html {
    scroll-padding-top: 100px;
  }

  .navbar {
    min-height: 68px;
    margin-top: 0.65rem;
  }

  .logo img {
    width: 46px;
    height: 46px;
  }

  .logo h2 {
    font-size: 1rem;
  }

  .hero {
    min-height: 640px;
    min-height: 100svh;
    padding: 8rem 7% 5rem;
    background-position: 58% center;
  }

  .hero-text h1 {
    font-size: clamp(2.4rem, 11vw, 3.5rem);
  }

  .about {
    grid-template-columns: 1fr;
  }

  .about-image {
    max-width: 540px;
    margin: 0 auto;
  }

  .testimonial-container {
    grid-template-columns: 1fr;
  }

  .footer-container {
    grid-template-columns: 1fr;
    gap: 1.5rem;
    text-align: center;
  }
}

@media (max-width: 420px) {
  .navbar {
    width: calc(100% - 1.25rem);
    padding-inline: 0.75rem;
  }

  .logo {
    gap: 0.55rem;
  }

  .logo img {
    width: 40px;
    height: 40px;
  }

  .hero-button {
    align-items: stretch;
    flex-direction: column;
  }

  .gallery-container {
    grid-template-columns: 1fr;
  }

  .gallery-container img {
    height: 230px;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}
