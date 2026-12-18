import React, { useRef, useState } from 'react';
import gymPoster from './media/poster.jpg';
import bakeryShopPoster from './media/work4-poster.jpg';
import sweetsShopPoster from './media/poster5.jpg';
import sweetsCounterPoster from './media/poster6.jpg';
import bakeryCounterPoster from './media/poster9.jpg';
import bakeryFrontPoster from './media/poster8.jpg';
import stillSweetsTray from './media/still-sweets-tray.jpg';
import stillDonutsOwner from './media/still-donuts-owner.jpg';
import stillSweetsBox from './media/still-sweets-box.jpg';
import stillDonutsBox from './media/still-donuts-box.jpg';
import stillBakeryFront from './media/still-bakery-front.jpg';
import stillPetitFour from './media/still-petit-four.jpg';
import stillSavoury from './media/still-savoury.jpg';
import stillSandwiches from './media/still-sandwiches.jpg';
import stillFlatbread from './media/still-flatbread.jpg';
import stillCookies from './media/still-cookies.jpg';
import stillDonutsBright from './media/still-donuts-bright-wide.jpg';
import portrait from './media/portrait.jpg';
import kmMark from './media/km-mark.png';


function FileCard({ children }: { children: React.ReactNode }) {
    return (
        <div className="file-card" dir="rtl" lang="ar" data-width="fluid">
            {children}
        </div>
    );
}

const whatsapp = 'https://wa.me/201029818970';
const phone = '01029818970';
const instagram = 'https://www.instagram.com/kaream_mohamedd';

type Film = {
    key: string;
    video: string;
    poster: string;
    title: string;
    line: string;
    duration: string;
    role: string;
};

type Still = { key: string; photo: string; title: string };

const gymFilms: Film[] = [
    {
        key: 'gym',
        video: 'media/gym.mp4',
        poster: gymPoster,
        title: 'فيديو ترويجي لصالة رياضية',
        line: '٣٠ ثانية داخل الصالة، مع نصوص على الشاشة.',
        duration: '٠:٣٠',
        role: 'تصوير · مونتاج',
    },
];

const shopFilms: Film[] = [
    {
        key: 'bakery-shop',
        video: 'media/bakery-shop.mp4',
        poster: bakeryShopPoster,
        title: 'فيديو ترويجي لمخبز',
        line: '٢٢ ثانية لصواني المعجنات والخبز داخل المخبز.',
        duration: '٠:٢٢',
        role: 'تصوير · مونتاج',
    },
    {
        key: 'sweets-shop',
        video: 'media/sweets-shop.mp4',
        poster: sweetsShopPoster,
        title: 'فيديو ترويجي لمحل حلويات شرقية',
        line: '١٤ ثانية داخل المحل: كلام على الكاميرا وعرض لصواني الحلويات.',
        duration: '٠:١٤',
        role: 'تصوير · مونتاج',
    },
    {
        key: 'sweets-counter',
        video: 'media/sweets-counter.mp4',
        poster: sweetsCounterPoster,
        title: 'فيديو ترويجي لمحل حلويات',
        line: '٢١ ثانية داخل المحل: مشهد كوميدي على الكاونتر وضيف بيدخل.',
        duration: '٠:٢١',
        role: 'تصوير · مونتاج',
    },
    {
        key: 'bakery-counter',
        video: 'media/bakery-counter.mp4',
        poster: bakeryCounterPoster,
        title: 'فيديو ترويجي لمحل حلويات ومخبوزات',
        line: '١٨ ثانية داخل المحل: صواني الحلويات على الرفوف ولقطات عند الكاونتر.',
        duration: '٠:١٨',
        role: 'تصوير · مونتاج',
    },
];

const stills: Still[] = [
    { key: 'sweets-tray', photo: stillSweetsTray, title: 'حلويات شرقية' },
    { key: 'donuts-owner', photo: stillDonutsOwner, title: 'دونات' },
    { key: 'sweets-box', photo: stillSweetsBox, title: 'حلويات مشكّلة' },
    { key: 'donuts-box', photo: stillDonutsBox, title: 'تشكيلة دونات' },
    { key: 'bakery-front', photo: stillBakeryFront, title: 'مخبوزات' },
    { key: 'petit-four', photo: stillPetitFour, title: 'بيتي فور' },
    { key: 'savoury', photo: stillSavoury, title: 'معجنات مشكّلة' },
    { key: 'sandwiches', photo: stillSandwiches, title: 'معجنات وساندويتشات' },
    { key: 'flatbread', photo: stillFlatbread, title: 'خبز بالزيتون' },
    { key: 'cookies', photo: stillCookies, title: 'كوكيز' },
    { key: 'donuts-bright', photo: stillDonutsBright, title: 'دونات ملوّنة' },
];

const steps = [
    'بنبدأ بفهم المكان وهدفه: بيقدّم إيه، ومين العميل اللي عايز توصله.',
    'بنصوّر في المكان في ميعاد نتفق عليه.',
    'المونتاج والتسليم: أقطّع وأظبّط النصوص، وأسلّمك الفيديو جاهز ينزل على حسابك.',
];

const services = [
    {
        en: 'Promo Films',
        ar: 'فيديوهات ترويجية',
        detail: 'فيديو قصير يعرّف العميل بالمكان وباللي يميّزه.',
        icon: 'film',
    },
    {
        en: 'Social Content',
        ar: 'Content للسوشيال ميديا',
        detail: 'ريلز ومقاطع قصيرة تنزل على حساب المكان.',
        icon: 'phone',
    },
    {
        en: 'Editing & Titles',
        ar: 'مونتاج ونصوص على الشاشة',
        detail: 'تقطيع، إيقاع، ونصوص تظبّط الرسالة على الشاشة.',
        icon: 'edit',
    },
    {
        en: 'On-location Shooting',
        ar: 'تصوير داخل المكان',
        detail: 'تصوير في المكان في ميعاد نتفق عليه، من غير تعطيل الشغل.',
        icon: 'camera',
    },
];

const navItems = [
    { href: '#work', label: 'Work' },
    { href: '#services', label: 'Services' },
    { href: '#about', label: 'About' },
    { href: '#contact', label: 'Contact' },
];

function Icon({ name }: { name: string }) {
    const common = {
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.4,
        strokeLinecap: 'round' as const,
        strokeLinejoin: 'round' as const,
        'aria-hidden': true,
    };
    if (name === 'film') {
        return (
            <svg {...common}>
                <rect x="3" y="5" width="18" height="14" rx="2.4" />
                <path d="M8 5v14M16 5v14M3 12h18" />
            </svg>
        );
    }
    if (name === 'phone') {
        return (
            <svg {...common}>
                <rect x="7" y="2.8" width="10" height="18.4" rx="2.6" />
                <path d="M11 18.4h2" />
            </svg>
        );
    }
    if (name === 'edit') {
        return (
            <svg {...common}>
                <path d="M4 6.5h10M4 12h7M4 17.5h10" />
                <path d="M17.5 10.2l2.8 2.8-5.6 5.6-3 .6.6-3 5.2-6Z" />
            </svg>
        );
    }
    return (
        <svg {...common}>
            <path d="M3.4 7.6h3l1.4-2h8.4l1.4 2h3v10.2a1.8 1.8 0 0 1-1.8 1.8H5.2a1.8 1.8 0 0 1-1.8-1.8V7.6Z" />
            <circle cx="12" cy="12.6" r="3.4" />
        </svg>
    );
}

function PlayGlyph() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9.2 6.2v11.6L18.6 12 9.2 6.2Z" fill="currentColor" />
        </svg>
    );
}

// A film holds its poster until someone asks for it: no video bytes travel on load.
function FilmCard({ film }: { film: Film }) {
    const video = useRef<HTMLVideoElement | null>(null);
    const [playing, setPlaying] = useState(false);

    const start = () => {
        const el = video.current;
        if (!el) return;
        if (!el.paused) {
            el.pause();
            return;
        }
        el.muted = false;
        const attempt = el.play();
        if (attempt && typeof attempt.catch === 'function') {
            attempt.catch(() => {
                el.muted = true;
                void el.play().catch(() => undefined);
            });
        }
    };

    return (
        <figure className="km-film">
            <div className="km-frame">
                <video
                    ref={video}
                    className="km-video"
                    src={film.video}
                    poster={film.poster}
                    playsInline
                    disablePictureInPicture
                    disableRemotePlayback
                    controlsList="nodownload noplaybackrate noremoteplayback"
                    loop
                    preload="none"
                    aria-label={film.title}
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                />
                <button
                    type="button"
                    className="km-play"
                    onClick={start}
                    aria-label={(playing ? 'إيقاف ' : 'تشغيل ') + film.title}
                >
                    <PlayGlyph />
                </button>
                <span className="km-dur" dir="ltr">
                    {film.duration}
                </span>
            </div>
            <figcaption className="km-film-text">
                <span className="km-film-title">{film.title}</span>
                <span className="km-film-line">{film.line}</span>
                <span className="km-film-role">{film.role}</span>
            </figcaption>
        </figure>
    );
}

function StillCard({ still, wide }: { still: Still; wide?: boolean }) {
    return (
        <figure className={wide ? 'km-still km-still--wide' : 'km-still'}>
            <img src={still.photo} alt={still.title} loading="lazy" decoding="async" />
            <figcaption className="km-still-title">{still.title}</figcaption>
        </figure>
    );
}

function SectionHead({ index, en, ar }: { index: string; en: string; ar?: string }) {
    return (
        <header className="km-head">
            <p className="km-kicker" dir="ltr">
                <span className="km-kicker-n">{index}</span>
                <span className="km-kicker-line" aria-hidden="true" />
                {en}
            </p>
            {ar ? <h2 className="km-h2">{ar}</h2> : null}
        </header>
    );
}

export function App() {
    const heroVideo = useRef<HTMLVideoElement | null>(null);
    const [heroPlaying, setHeroPlaying] = useState(false);

    const playHero = () => {
        const el = heroVideo.current;
        if (!el) return;
        if (!el.paused) {
            el.pause();
            return;
        }
        el.muted = false;
        const attempt = el.play();
        if (attempt && typeof attempt.catch === 'function') {
            attempt.catch(() => {
                el.muted = true;
                void el.play().catch(() => undefined);
            });
        }
    };

    return (
        <FileCard lang="ar" dir="rtl">
            <header className="km-nav">
                <a className="km-brand" href="#top">
                    <img src={kmMark} alt="" className="km-brand-mark" />
                    <span className="km-brand-name">Kaream Mohamed</span>
                </a>
                <nav className="km-nav-links" aria-label="Sections">
                    {navItems.map((item) => (
                        <a key={item.href} href={item.href} className="km-nav-link">
                            {item.label}
                        </a>
                    ))}
                </nav>
                <a className="km-nav-cta" href={whatsapp}>
                    WhatsApp
                </a>
            </header>

            <main id="top">
                <section className="km-hero">
                    <div className="km-hero-copy">
                        <p className="km-eyebrow">تصوير وإنتاج فيديو</p>
                        <h1 className="km-h1" dir="ltr">
                            Video production for <em>gyms, cafés, restaurants</em> &amp; clinics.
                        </h1>
                        <p className="km-hero-lead">
                            بصوّر وبونتّج فيديوهات قصيرة تخلّي العميل يفهم المكان من أول نظرة. من الفكرة، للتصوير،
                            للمونتاج، لحد التسليم.
                        </p>
                        <div className="km-hero-actions">
                            <a className="km-btn km-btn--solid" href={whatsapp}>
                                كلّمني على واتساب
                            </a>
                            <a className="km-btn km-btn--ghost" href="#work">
                                شوف الشغل
                            </a>
                        </div>
                    </div>

                    <div className="km-hero-media">
                        <video
                            ref={heroVideo}
                            className="km-hero-video"
                            src="media/bakery-front.mp4"
                            poster={bakeryFrontPoster}
                            playsInline
                            disablePictureInPicture
                            disableRemotePlayback
                            controlsList="nodownload noplaybackrate noremoteplayback"
                            loop
                            preload="none"
                            aria-label="فيديو ترويجي لمحل مخبوزات"
                            onPlay={() => setHeroPlaying(true)}
                            onPause={() => setHeroPlaying(false)}
                        />
                        <button
                            type="button"
                            className="km-hero-play"
                            onClick={playHero}
                            aria-label={heroPlaying ? 'إيقاف الفيديو' : 'تشغيل الفيديو'}
                        >
                            <PlayGlyph />
                            <span>{heroPlaying ? 'إيقاف الفيديو' : 'تشغيل الفيديو'}</span>
                        </button>
                    </div>
                </section>

                <section className="km-sec" id="work">
                    <SectionHead index="01" en="Selected Work" ar="أعمال مختارة" />

                    <div className="km-block">
                        <SectionHead index="02" en="Gym" ar="صالة رياضية" />
                        <div className="km-films km-films--single">
                            {gymFilms.map((film) => (
                                <FilmCard key={film.key} film={film} />
                            ))}
                        </div>
                    </div>

                    <div className="km-block">
                        <SectionHead index="03" en="Bakery & Sweets" ar="مخبز وحلويات" />
                        <div className="km-films">
                            {shopFilms.map((film) => (
                                <FilmCard key={film.key} film={film} />
                            ))}
                        </div>
                    </div>

                    <div className="km-block">
                        <SectionHead index="04" en="Stills" ar="صور من الشغل" />
                        <div className="km-stills">
                            {stills.map((still, index) => (
                                <StillCard
                                    key={still.key}
                                    still={still}
                                    wide={index === stills.length - 1}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                <section className="km-sec" id="about">
                    <div className="km-about-head">
                        <SectionHead index="05" en="About" ar="عنّي" />
                        <div className="km-portrait">
                            <img src={portrait} alt="Kaream Mohamed" />
                        </div>
                    </div>
                    <div className="km-about">
                        <p className="km-body">
                            مصوّر فيديو متخصص في الأماكن التجارية: جيم، كافيه، مطعم، أماكن إدارية، وعيادات. كل مكان له
                            هوية تميّزه، ومهمتي إني أوصل الهوية دي للمتفرّج في ٣٠ ثانية أو أكتر، من الفكرة، للتصوير،
                            للمونتاج، لحد التسليم. وبجانب ده بشتغل على محتوى الترند: فيديوهات بتوصل لملايين المشاهدات
                            على السوشيال ميديا.
                        </p>
                    </div>

                    <div className="km-block">
                        <SectionHead index="06" en="Process" ar="إزاي بنشتغل" />
                        <ol className="km-steps">
                            {steps.map((step, index) => (
                                <li key={step} className="km-step">
                                    <span className="km-step-n" dir="ltr">
                                        {'0' + (index + 1)}
                                    </span>
                                    <span className="km-step-t">{step}</span>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                <section className="km-sec" id="services">
                    <SectionHead index="07" en="Services" ar="الخدمات" />
                    <ul className="km-svc">
                        {services.map((item) => (
                            <li key={item.en} className="km-svc-item">
                                <span className="km-svc-icon">
                                    <Icon name={item.icon} />
                                </span>
                                <span className="km-svc-body">
                                    <span className="km-svc-en" dir="ltr">
                                        {item.en}
                                    </span>
                                    <span className="km-svc-ar">{item.ar}</span>
                                    <span className="km-svc-d">{item.detail}</span>
                                </span>
                            </li>
                        ))}
                    </ul>
                    <p className="km-svc-cap">
                        تصوير بجودة عالية، إضاءة ومعدات كاملة، على <bdi>iPhone 17 Pro Max</bdi>.
                    </p>
                </section>

                <section className="km-contact" id="contact">
                    <SectionHead index="08" en="Contact" ar="تواصل معي" />
                    <p className="km-contact-lead">Send me تفاصيل المكان على واتساب، وهرد عليك.</p>
                    <a className="km-phone" href={'tel:' + phone} dir="ltr">
                        {phone}
                    </a>
                    <div className="km-actions">
                        <a className="km-btn km-btn--solid km-btn--lg" href={whatsapp}>
                            كلّمني على واتساب
                        </a>
                        <a className="km-btn km-btn--ghost km-btn--lg" href={instagram}>
                            <svg className="km-ig" viewBox="0 0 24 24" aria-hidden="true">
                                <rect
                                    x="3.2"
                                    y="3.2"
                                    width="17.6"
                                    height="17.6"
                                    rx="5.2"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                />
                                <circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" strokeWidth="1.5" />
                                <circle cx="17.1" cy="6.9" r="1.1" fill="currentColor" />
                            </svg>
                            تابعني على إنستجرام
                        </a>
                    </div>
                </section>

                <footer className="km-footer">
                    <span className="km-footer-name">Kaream Mohamed</span>
                    <span className="km-footer-role">Video Production · تصوير وإنتاج فيديو</span>
                </footer>
            </main>
        </FileCard>
    );
}
