import { useEffect, useRef, useState } from "react";
import heroImage from "./assets/coffee-hero.png";

const formats = [
  {
    name: "Espresso",
    eyebrow: "01 / INTENSE",
    description:
      "Плотный, сладкий и собранный. Короткая чашка, в которой характер зерна раскрывается с максимальной точностью.",
    specs: ["18 г кофе", "36 г напитка", "28 сек"],
    image:
      "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Filter",
    eyebrow: "02 / BRIGHT",
    description:
      "Чистый и многослойный вкус. Медленное заваривание подчёркивает фруктовые ноты и природную сладость.",
    specs: ["15 г кофе", "250 мл воды", "3 мин"],
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Cold Brew",
    eyebrow: "03 / SMOOTH",
    description:
      "Освежающий кофе с мягким телом и шоколадным послевкусием. Настаивается медленно, пьётся легко.",
    specs: ["80 г кофе", "1 л воды", "14 часов"],
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1200&q=85",
  },
];

const steps = [
  {
    title: "Origin",
    text: "Выбираем выразительное зерно с прозрачным происхождением.",
    image:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Roasting",
    text: "Обжариваем малыми партиями, сохраняя характер терруара.",
    image:
      "https://images.unsplash.com/photo-1511081692775-05d0f180a065?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Brewing",
    text: "Ищем точный рецепт, где баланс важнее громкости.",
    image:
      "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Enjoying",
    text: "Оставляем время для паузы, вкуса и хорошего разговора.",
    image:
      "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?auto=format&fit=crop&w=900&q=85",
  },
];

const gallery = [
  {
    title: "Утро в медленном ритме",
    tag: "RITUAL",
    image:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1400&q=85",
  },
  {
    title: "Точность каждого пролива",
    tag: "CRAFT",
    image:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1400&q=85",
  },
  {
    title: "Вкус места и сезона",
    tag: "ORIGIN",
    image:
      "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1400&q=85",
  },
  {
    title: "Люди вокруг кофе",
    tag: "COMMUNITY",
    image:
      "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1400&q=85",
  },
];

const faqs = [
  {
    q: "Как выбрать кофе для дома?",
    a: "Начните со способа приготовления. Для эспрессо подойдут более плотные и сладкие лоты, для фильтра — яркие и фруктовые. В карточке каждого зерна мы указываем лучший способ заваривания.",
  },
  {
    q: "Когда вы обжариваете зерно?",
    a: "Мы обжариваем кофе небольшими партиями три раза в неделю и отправляем заказы в течение 48 часов после обжарки.",
  },
  {
    q: "Можно ли оформить подписку?",
    a: "Да. Выберите объём, частоту доставки и любимый профиль — остальное мы возьмём на себя. Подписку можно приостановить в любой момент.",
  },
  {
    q: "Вы доставляете по всей России?",
    a: "Доставляем по всей стране курьерскими службами и в пункты выдачи. Точная стоимость и срок рассчитываются при оформлении заказа.",
  },
];

function Arrow({ direction = "right" }: { direction?: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d={direction === "right" ? "M5 12h14m-5-5 5 5-5 5" : "M19 12H5m5-5-5 5 5 5"}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M6.5 8.5h11l.8 11h-12.6l.8-11ZM9 9V6.5a3 3 0 0 1 6 0V9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export default function App() {
  const [activeFormat, setActiveFormat] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const galleryRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, scrollLeft: 0 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const scrollGallery = (direction: number) => {
    galleryRef.current?.scrollBy({
      left: direction * Math.min(window.innerWidth * 0.72, 720),
      behavior: "smooth",
    });
  };

  return (
    <main>
      <header className="site-header">
        <a className="logo" href="#top" aria-label="Ritual Coffee">
          RITUAL<span>●</span>
        </a>
        <nav aria-label="Основная навигация">
          <a href="#top">Главная</a>
          <a href="#formats">Кофе</a>
          <a href="#process">Процесс</a>
          <a href="#gallery">Галерея</a>
          <a href="#contacts">Контакты</a>
        </nav>
        <button className="bag" aria-label="Открыть корзину">
          <BagIcon />
          <span>0</span>
        </button>
      </header>

      <section className="hero" id="top">
        <div className="hero-kicker hero-animate">SPECIALTY COFFEE / MOSCOW</div>
        <h1 className="hero-animate">COFFEE IS A<br />DAILY RITUAL</h1>
        <div className="hero-copy hero-animate">
          <p>
            Кофе — это больше, чем напиток. Это короткая пауза, точное движение
            и вкус, который возвращает в настоящий момент.
          </p>
          <a href="#formats" className="round-cta" aria-label="Выбрать кофе">
            <span>ВЫБРАТЬ<br />КОФЕ</span>
            <Arrow />
          </a>
        </div>
        <figure className="hero-image hero-animate">
          <img src={heroImage} alt="Чашка эспрессо на льняной ткани" />
          <figcaption>
            <span>HOUSE RITUAL</span>
            <span>BLEND № 01</span>
          </figcaption>
        </figure>
      </section>

      <section className="formats section-pad" id="formats">
        <div className="section-heading reveal">
          <span className="section-index">01</span>
          <h2>YOUR COFFEE,<br />YOUR WAY</h2>
          <p>Один продукт — разные характеры. Найдите свой ежедневный ритуал.</p>
        </div>
        <div className="format-layout reveal">
          <div className="format-tabs" role="tablist" aria-label="Форматы кофе">
            {formats.map((format, index) => (
              <button
                key={format.name}
                className={activeFormat === index ? "active" : ""}
                onClick={() => setActiveFormat(index)}
                role="tab"
                aria-selected={activeFormat === index}
              >
                <span>0{index + 1}</span>
                {format.name}
              </button>
            ))}
          </div>
          <div className="format-visual" key={formats[activeFormat].name}>
            <img src={formats[activeFormat].image} alt={formats[activeFormat].name} />
            <span className="image-label">{formats[activeFormat].eyebrow}</span>
          </div>
          <div className="format-details">
            <p>{formats[activeFormat].description}</p>
            <div className="specs">
              {formats[activeFormat].specs.map((spec) => <span key={spec}>{spec}</span>)}
            </div>
            <button className="text-link">Подробнее <Arrow /></button>
          </div>
        </div>
      </section>

      <section className="process section-pad" id="process">
        <div className="section-heading reveal">
          <span className="section-index">02</span>
          <h2>FROM SEED<br />TO CUP</h2>
          <p>Четыре этапа. Сотни решений. Одна по-настоящему хорошая чашка.</p>
        </div>
        <div className="steps">
          {steps.map((step, index) => (
            <article className={`step-card reveal step-${index + 1}`} key={step.title}>
              <div className="step-image"><img src={step.image} alt="" /></div>
              <div className="step-title"><span>0{index + 1}</span><h3>{step.title}</h3></div>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="gallery-section" id="gallery">
        <div className="gallery-head section-pad reveal">
          <div>
            <span className="section-index">03</span>
            <h2>COFFEE<br />CULTURE</h2>
          </div>
          <div className="gallery-controls">
            <button onClick={() => scrollGallery(-1)} aria-label="Предыдущий слайд"><Arrow direction="left" /></button>
            <button onClick={() => scrollGallery(1)} aria-label="Следующий слайд"><Arrow /></button>
          </div>
        </div>
        <div
          className="gallery-track reveal"
          ref={galleryRef}
          onMouseDown={(event) => {
            if (!galleryRef.current) return;
            drag.current = { active: true, startX: event.pageX, scrollLeft: galleryRef.current.scrollLeft };
          }}
          onMouseMove={(event) => {
            if (!drag.current.active || !galleryRef.current) return;
            galleryRef.current.scrollLeft = drag.current.scrollLeft - (event.pageX - drag.current.startX);
          }}
          onMouseUp={() => (drag.current.active = false)}
          onMouseLeave={() => (drag.current.active = false)}
        >
          {gallery.map((item, index) => (
            <article className="gallery-card" key={item.title}>
              <img src={item.image} alt={item.title} draggable="false" />
              <span>{item.tag} / 0{index + 1}</span>
              <h3>{item.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="faq section-pad" id="faq">
        <div className="section-heading reveal">
          <span className="section-index">04</span>
          <h2>QUESTIONS?<br />WE HAVE ANSWERS</h2>
        </div>
        <div className="faq-list reveal">
          {faqs.map((faq, index) => (
            <div className={`faq-item ${openFaq === index ? "open" : ""}`} key={faq.q}>
              <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}>
                <span>0{index + 1}</span>
                <strong>{faq.q}</strong>
                <i>{openFaq === index ? "−" : "+"}</i>
              </button>
              <div className="faq-answer"><p>{faq.a}</p></div>
            </div>
          ))}
        </div>
      </section>

      <footer id="contacts">
        <div className="footer-top reveal">
          <span className="section-index">05</span>
          <p>Заходите на кофе,<br />оставайтесь ради атмосферы.</p>
        </div>
        <div className="footer-title reveal">
          <h2>LET'S HAVE<br />COFFEE</h2>
          <a className="round-cta light" href="mailto:hello@ritual.coffee">
            <span>НАПИСАТЬ<br />НАМ</span><Arrow />
          </a>
        </div>
        <div className="footer-info">
          <div><span>АДРЕС</span><p>Москва, Хлебозавод<br />Новодмитровская, 1</p></div>
          <div><span>ЧАСЫ РАБОТЫ</span><p>Пн–Пт: 08:00–21:00<br />Сб–Вс: 09:00–22:00</p></div>
          <div><span>СВЯЗЬ</span><p>hello@ritual.coffee<br />+7 495 120 11 20</p></div>
          <div><span>СОЦИАЛЬНЫЕ СЕТИ</span><p><a href="#">Telegram</a><br /><a href="#">Instagram*</a></p></div>
        </div>
        <div className="footer-bottom"><span>© 2025 RITUAL COFFEE</span><span>ROASTED WITH CARE</span></div>
      </footer>
    </main>
  );
}
