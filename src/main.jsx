import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowLeft, ArrowRight, Heart, Volume2, VolumeX, X } from 'lucide-react';
import './style.css';

const memories = [
  { id: 2, src: '/2.jpg', caption: 'Чи минь намайг хаана ч байсан гүнж шиг байлгадаг.' },
  { id: 3, src: '/3.jpg', caption: 'Бид хоёрын бас нэг хөөрхөн дурсамж.' },
  { id: 4, src: '/4.jpg', caption: 'Чиний мөрөн дээр би бүх санаа зовнилоо мартдаг.' },
  { id: 7, src: '/7.jpg', caption: 'Надтай хамт хүүхэд шиг эрхэлж, тэнэгтэж чаддаг хүн.' },
  { id: 8, src: '/8.jpg', caption: 'Очих газар нь чухал биш. Чамтайгаа машиндаа хамт сууж, дуу сонсож, элдвийг ярьж явах тэр л мөч хамгийн жаргалтай, хамгийн тухтай байдаг. ❤' },
  { id: 9, src: '/9.jpg', caption: 'Би чиний ялалтад өөрөөсөө илүү баярладаг үзэгч шүү.' },
  { id: 10, src: '/10.jpg', caption: 'Хөвсгөлийн үзэсгэлэнт байгалиас ч илүү чамтай өнгөрүүлсэн мөчүүд минь дурсамжтай үлдсэн.' },
  { id: 11, src: '/11.jpg', caption: 'Алсыг харагч дээр суухдаа айж байсан ч чи хажууд минь байсан болохоор айдсаа давж чадсан.' },
  { id: 12, src: '/12.jpg', caption: 'Бидний үерхлийн эхлэл жаахан байжээ, хоёулаа.' },
  { id: 13, src: '/13.jpg', caption: 'Хаана ч явсан биеэ зөв авч явж, үг яриа, үйлдэл бүрээрээ өөрийгөө илэрхийлж чаддаг. Чамаараа үргэлж бахархдаг.' },
  { id: 14, src: '/14.jpg', caption: '2023 онд хайрын минь надад өгсөн бэлэг.' },
  { id: 15, src: '/15.jpg', caption: 'Хамгийн энгийн мөчүүдийг хүртэл хөгжилтэй болгож чаддаг хүн.' },
  { id: 16, src: '/16.jpg', caption: '4 жил хадгалсан бэлэг.' },
  { id: 18, src: '/18.jpg', caption: 'Бидний бас нэгэн хөгжилтэй өдөр.' },
  { id: 19, src: '/19.jpg', caption: 'Хэзээ ч битгий надаас холдоорой. Үүрд мөрийг чинь дэрлээд хамт байя, хайраа.' },
];
const goals = [
  'Хамтдаа очиж үзээгүй газруудаараа аялах.',
  'Хэцүү өдрүүдэд ч бие биенээ орхихгүй байх.',
  'Хоёулаа сургуулиа төгсөөд гоё ажилд орох.',
];
const coupons = [
  { icon: '☕', title: 'Өглөөний цай', text: 'Хүссэн өглөөний цайгаа орондоо уух эрх.', color: '#e43880' },
  { icon: '🎮', title: 'Тоглох цаг', text: '2 цаг хүссэнээ тоглох эрх.', color: '#8039e9' },
  { icon: '🎬', title: 'Киноны болзоо', text: 'Хүссэн киногоо хамт үзэх эрх.', color: '#e77a22' },
  { icon: '🍲', title: 'Дуртай хоол', text: 'Дуртай хоолоо хэзээ ч хамаагүй хийлгүүлэх эрх.', color: '#d52d66' },
  { icon: '♡', title: 'Массаж', text: 'Массаж хийлгүүлэх эрх.', color: '#259882' },
  { icon: '⛸', title: 'Хамтдаа гулгах', text: 'Хамтдаа хүссэн газраа очиж гулгах эрх.', color: '#3d71d8' },
  { icon: '✧', title: 'Аяга угаахгүй өдөр', text: 'Аяга угаахаас чөлөөлөгдөх 1 эрх.', color: '#d09534' },
];

function makeMusic() {
  let context;
  let timer;
  let step = 0;
  // A quiet, original bell-like loop made with Web Audio. It begins after the visitor presses play.
  const notes = [261.63, 329.63, 392, 329.63, 293.66, 349.23, 440, 349.23, 261.63, 329.63, 392, 523.25];
  const playNote = () => {
    if (!context) return;
    const now = context.currentTime;
    const frequency = notes[step % notes.length];
    const osc = context.createOscillator();
    const overtone = context.createOscillator();
    const gain = context.createGain();
    const soft = context.createGain();
    osc.type = 'sine'; overtone.type = 'sine';
    osc.frequency.value = frequency;
    overtone.frequency.value = frequency * 2;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);
    soft.gain.value = 0.16;
    osc.connect(gain); overtone.connect(soft); soft.connect(gain); gain.connect(context.destination);
    osc.start(now); overtone.start(now); osc.stop(now + 1.2); overtone.stop(now + 1.2);
    step += 1;
  };
  return {
    start() {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return false;
      context ||= new Audio();
      context.resume();
      if (!timer) { playNote(); timer = window.setInterval(playNote, 730); }
      return true;
    },
    stop() { if (timer) window.clearInterval(timer); timer = undefined; context?.suspend(); },
  };
}

function App() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [lightbox, setLightbox] = useState(false);
  const [usedCoupons, setUsedCoupons] = useState(() => {
    try { const saved = JSON.parse(localStorage.getItem('our-love-coupons-used') || '[]'); return Array.isArray(saved) ? saved.filter(Number.isInteger) : []; }
    catch { return []; }
  });
  const [openedGoals, setOpenedGoals] = useState([]);
  const [openCoupon, setOpenCoupon] = useState(null);
  const [countdown, setCountdown] = useState(null);
  const [burst, setBurst] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const audio = useRef(null);
  const touchX = useRef(null);
  const sections = useRef([]);
  const current = memories[active];

  useEffect(() => {
    audio.current = makeMusic();
    const timer = window.setTimeout(() => setLoaded(true), 100);
    return () => { clearTimeout(timer); audio.current?.stop(); };
  }, []);

  useEffect(() => {
    const update = () => {
      const delta = new Date('2027-01-01T00:00:00+08:00').getTime() - Date.now();
      if (delta <= 0) { setCountdown(null); return; }
      setCountdown({ d: Math.floor(delta / 86400000), h: Math.floor(delta / 3600000) % 24, m: Math.floor(delta / 60000) % 60, s: Math.floor(delta / 1000) % 60 });
    };
    update(); const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (currentSection === 2 || currentSection === 4) sections.current[currentSection]?.scrollTo({ top: 0 });
  }, [currentSection]);

  useEffect(() => {
    localStorage.setItem('our-love-coupons-used', JSON.stringify(usedCoupons));
  }, [usedCoupons]);

  useEffect(() => {
    const onKey = (e) => {
      if (letterOpen && e.key === 'Escape') setLetterOpen(false);
      if (lightbox && e.key === 'Escape') setLightbox(false);
      if (openCoupon !== null && e.key === 'Escape') setOpenCoupon(null);
      if (currentSection === 2 && e.key === 'ArrowRight') setActive((v) => (v + 1) % memories.length);
      else if (currentSection === 2 && e.key === 'ArrowLeft') setActive((v) => (v + memories.length - 1) % memories.length);
      else if (![2, 4].includes(currentSection) && (e.key === 'ArrowDown' || e.key === 'ArrowRight')) setCurrentSection((v) => Math.min(6, v + 1));
      else if (![2, 4].includes(currentSection) && (e.key === 'ArrowUp' || e.key === 'ArrowLeft')) setCurrentSection((v) => Math.max(0, v - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [letterOpen, lightbox, openCoupon, currentSection]);

  const go = (index) => setCurrentSection(Math.max(0, Math.min(6, index)));
  const changePhoto = (direction) => setActive((v) => (v + direction + memories.length) % memories.length);
  const toggleMusic = () => {
    if (playing) { audio.current.stop(); setPlaying(false); }
    else if (audio.current.start()) setPlaying(true);
  };
  const revealGift = () => {
    setBurst(true); window.setTimeout(() => setBurst(false), 1300); go(1);
  };
  const toggleCoupon = (id) => setUsedCoupons((old) => old.includes(id) ? old.filter((item) => item !== id) : [...old, id]);

  return <main className={loaded ? 'app loaded' : 'app'}>
    <div className="ambient" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /><span />{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ left: `${(i * 47 + 9) % 100}%`, animationDelay: `${(i % 9) * -.73}s`, animationDuration: `${9 + i % 8}s` }}>✦</i>)}</div>
    {burst && <div className="confetti" aria-hidden="true">{Array.from({ length: 34 }, (_, i) => <i key={i} style={{ '--x': `${(i * 73) % 100}%`, '--delay': `${(i % 6) * .045}s`, '--rotation': `${(i * 47) % 360}deg` }}>{i % 3 === 0 ? '✦' : '·'}</i>)}</div>}
    <header className="topbar"><div className="header-left"><a className="brand" href="#home" onClick={(e) => { e.preventDefault(); go(0); }}><span className="brand-star">✦</span> OUR LITTLE STORY</a>{currentSection > 0 && <button className="back-button" onClick={() => go(currentSection - 1)}><ArrowLeft size={14} /><span>Өмнөх хуудас</span></button>}</div><button className="sound-toggle" onClick={toggleMusic} aria-label={playing ? 'Хөгжим зогсоох' : 'Хөгжим асаах'}>{playing ? <Volume2 size={16} /> : <VolumeX size={16} />}<span>{playing ? 'Дуу асаалттай' : 'Дуу асаах'}</span></button></header>

    <section className={`screen cover ${currentSection === 0 ? 'active' : ''}`} id="home" data-section="0" ref={(el) => sections.current[0] = el}>
      <div className="cover-glow" />
      <div className="wreath wreath-top"><i>✦</i><b>✧</b><b>✧</b><b>✧</b><b>✧</b><i>✦</i></div>
      <div className="cover-copy">
        <p className="overline">Чамд зориулсан жижигхэн бэлэг</p>
        <div className="year">2027</div>
        <p className="happy">HAPPY NEW YEAR</p>
        <div className="gold-line"><span>✦</span></div>
        <h1>Бидний түүх</h1>
        <p className="cover-note">Он солигдох мөчид, өнгөрсөн бүх гоё дурсамжаа<br className="desktop-break" /> чамтайгаа хамт дахин нэг эргэн санацгаая.</p>
        {countdown && <div className="countdown" aria-label="Шинэ он хүртэл"><span><b>{String(countdown.d).padStart(2, '0')}</b><small>ӨДӨР</small></span><i>:</i><span><b>{String(countdown.h).padStart(2, '0')}</b><small>ЦАГ</small></span><i>:</i><span><b>{String(countdown.m).padStart(2, '0')}</b><small>МИНУТ</small></span><i>:</i><span><b>{String(countdown.s).padStart(2, '0')}</b><small>СЕКУНД</small></span></div>}
        <button className="gold-button" onClick={revealGift}>Бэлгээ нээх <span>↗</span></button>
      </div>
      <div className="cover-foot"><span>ЗӨВХӨН ЧАМД</span><span>♡</span><span>НЭГ ДУРСАМЖААС ЭХЭЛНЭ</span></div>
      <button className="scroll-hint" onClick={() => go(1)} aria-label="Үргэлжлүүлэх"><ArrowDown size={15} /></button>
    </section>

    <section className={`screen chapter ${currentSection === 1 ? 'active' : ''}`} data-section="1" ref={(el) => sections.current[1] = el}>
      <div className="chapter-inner">
        <p className="overline">НЭГ ЖИЛИЙН ТӨГСГӨЛ · ШИНЭ ЭХЛЭЛ</p>
        <div className="chapter-number">01 <span>—</span> ∞</div>
        <h2>Бид хоёрын<br /><em>жижигхэн ертөнц</em></h2>
        <p className="chapter-description">Бидний хамгийн нандин мөчүүд энд бий.</p>
        <button className="text-link" onClick={() => go(2)}>Бидний зургуудыг үзэх <ArrowRight size={16} /></button>
      </div>
      <div className="chapter-stamp"><span>OUR</span><b>✧</b><span>STORY</span></div>
      <span className="side-label">A LITTLE GIFT FOR YOU</span>
    </section>

    <section className={`screen memories-screen ${currentSection === 2 ? 'active' : ''}`} data-section="2" ref={(el) => sections.current[2] = el}>
      <div className="memory-heading"><p className="overline">БИДНИЙ ХАМТДАА</p><h2>Хадгалж үлдээмээр <em>мөчүүд.</em></h2><p>Зураг бүр нэг түүх. Энэ бол биднийх.</p></div>
      <div className="memory-stage" onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }} onTouchEnd={(e) => { if (touchX.current === null) return; const delta = e.changedTouches[0].clientX - touchX.current; if (Math.abs(delta) > 45) changePhoto(delta < 0 ? 1 : -1); touchX.current = null; }}>
        <button className="circle-arrow left" onClick={() => changePhoto(-1)} aria-label="Өмнөх зураг"><ArrowLeft size={18} /></button>
        <div className="memory-slide" key={current.id}>
          <div className="photo-frame"><img src={current.src} alt={`Бидний ${current.id} дугаартай зураг`} onClick={() => setLightbox(true)} title="Томоор харах" /></div>
          <div className="caption-panel"><span className="memory-count">ДУРСАМЖ {String(active + 1).padStart(2, '0')} / {memories.length}</span><p className="memory-caption">{current.caption || 'Энэ зурагтай холбоотой үгийг удахгүй нэмнэ.'}</p></div>
        </div>
        <button className="circle-arrow right" onClick={() => changePhoto(1)} aria-label="Дараах зураг"><ArrowRight size={18} /></button>
      </div>
      <div className="memory-details"><div className="dots" aria-label="Зураг сонгох">{memories.map((m, i) => <button key={m.id} className={active === i ? 'dot selected' : 'dot'} onClick={() => setActive(i)} aria-label={`${i + 1}-р зураг`} />)}</div><div className="memory-bottom"><span>← ЗУРГИЙГ СОЛИХЫН ТУЛД SWIPE ХИЙГЭЭРЭЙ →</span><button className="text-link" onClick={() => go(3)}>2027 оны зорилго <ArrowDown size={15} /></button></div></div>
    </section>

    <section className={`screen goals-screen ${currentSection === 3 ? 'active' : ''}`} data-section="3" ref={(el) => sections.current[3] = el}>
      <p className="overline">БИДНИЙ ШИНЭ ЖИЛИЙН ТӨЛӨВЛӨГӨӨ</p><h2>2027 оны <em>зорилго.</em></h2><p className="wish-instructions">Хамтдаа мөрөөдөөд, хамтдаа биелүүлнэ.</p>
      <div className="goals-list">{goals.map((goal, index) => <button className={`goal-flip ${openedGoals.includes(index) ? 'goal-open' : ''}`} key={goal} onClick={() => setOpenedGoals((old) => old.includes(index) ? old.filter((item) => item !== index) : [...old, index])}><span className="goal-flip-inner"><span className="goal-face goal-front"><i>✧</i><small>2027 ОНЫ ЗОРИЛГО · 0{index + 1}</small><b>ДАРЖ НЭЭХ</b></span><span className="goal-face goal-back"><small>2027 ОНЫ ЗОРИЛГО · 0{index + 1}</small><b>{goal}</b></span></span></button>)}</div>
      <button className="gold-button goals-next" onClick={() => go(4)}>Эрхийн бичгүүдээ үзэх <span>↗</span></button>
    </section>

    <section className={`screen coupon-screen ${currentSection === 4 ? 'active' : ''}`} data-section="4" ref={(el) => sections.current[4] = el}>
      <p className="overline">АЗЖАРГАЛААС ГЭЛГЭЭД</p><h2>Love <em>Coupon</em></h2><p className="coupon-subtitle">Хайртай хүнээс чинь өгч буй жижигхэн эрхүүд ♡</p>
      <div className="coupon-summary"><span><b>{coupons.length - usedCoupons.length}</b><small>ҮЛДСЭН</small></span><i>·</i><span><b>{usedCoupons.length}</b><small>АШИГЛАСАН</small></span></div>
      <div className="coupon-grid">{coupons.map((coupon, index) => { const used = usedCoupons.includes(index); return <button className={`coupon-index ${used ? 'coupon-used' : ''}`} style={{ '--ticket-color': coupon.color }} key={coupon.title} onClick={() => setOpenCoupon(index)}><span className="coupon-index-stub"><b>♥</b><small>LOVE<br />COUPON</small></span><span className="coupon-index-copy"><small>ЭРХИЙН БИЧИГ</small><strong>Купон №{String(index + 1).padStart(2, '0')}</strong><em>{used ? 'АШИГЛАСАН' : 'НЭЭЖ ҮЗЭХ ↗'}</em></span></button>; })}</div>
      <button className="text-link coupon-next" onClick={() => go(5)}>Захиа руу <ArrowRight size={15} /></button>
    </section>

    {openCoupon !== null && <div className="coupon-modal-backdrop" onClick={() => setOpenCoupon(null)}><article className="coupon-ticket-wrap" style={{ '--ticket-color': coupons[openCoupon].color }} onClick={(e) => e.stopPropagation()}><button className="coupon-close" onClick={() => setOpenCoupon(null)} aria-label="Хаах"><X size={20} /></button><div className="coupon-ticket"><aside className="coupon-ticket-stub"><span>♥</span><b>LOVE</b><small>COUPON</small><i>№ {String(openCoupon + 1).padStart(2, '0')}</i></aside><div className="coupon-ticket-content"><small className="coupon-goodfor">ЭНЭ ЭРХИЙН БИЧИГ НЬ ДАРААХ ЭРХТЭЙ</small><div className="coupon-bigicon">{coupons[openCoupon].icon}</div><h2>{coupons[openCoupon].title}</h2><p>{coupons[openCoupon].text}</p><div className="coupon-signatures"><span><small>ХЭНД</small><b>ГЭЛГЭЭД</b></span><span><small>ХЭНЭЭС</small><b>АЗЖАРГАЛААС</b></span></div></div></div><div className="coupon-modal-actions"><span className={usedCoupons.includes(openCoupon) ? 'coupon-status used' : 'coupon-status'}>{usedCoupons.includes(openCoupon) ? '✓ АШИГЛАСАН' : 'ЭНЭ КУПОН АШИГЛААГҮЙ'}</span><button onClick={() => toggleCoupon(openCoupon)}>{usedCoupons.includes(openCoupon) ? 'АШИГЛАСАН ТӨЛӨВИЙГ БУЦААХ' : 'АШИГЛАСАН ГЭЖ ТЭМДЭГЛЭХ'}</button></div></article></div>}

    <section className={`screen letter-screen ${currentSection === 5 ? 'active' : ''}`} data-section="5" ref={(el) => sections.current[5] = el}>
      <div className="letter-decoration">✧</div><p className="overline">ШИНЭ ОН · ШИНЭ ДУРСАМЖ</p><h2>Хамгийн гоё бэлэг<br />бол <em>чи өөрөө.</em></h2><p className="letter-intro">Хэлж амжаагүй үгсээ чамдаа зориулж үлдээлээ.</p>
      <button className="letter-card" onClick={() => setLetterOpen(true)}><span className="envelope-icon">✉</span><span className="letter-card-text"><small>НУУЦХАН ЗУРВАС</small><b>Миний захиаг нээх</b><i>✦</i></span><ArrowRight size={18} /></button>
      <p className="letter-footnote">ЗӨВХӨН ЧИ УНШИХАД</p><button className="text-link letter-next" onClick={() => go(6)}>Төгсгөл рүү <ArrowRight size={15} /></button>
    </section>

    <section className={`screen ending ${currentSection === 6 ? 'active' : ''}`} data-section="6" ref={(el) => sections.current[6] = el}>
      <div className="ending-star">✦</div><p className="overline">2027 · БИДНИЙ ДАРААГИЙН БҮЛЭГ</p><h2>Ирэх онуудад ч<br /><em>хамтдаа.</em></h2><div className="gold-line"><span>♡</span></div><p className="ending-note">Шинэ оны мэнд, хайрт минь.<br />Чамдаа хайртай.</p><button className="gold-button" onClick={() => go(0)}>Дахин эхнээс нь үзэх <span>↻</span></button><div className="ending-footer">ХАЙРТАЙГААС НЬ, ЧАМД ✦</div>
    </section>

    {lightbox && <div className="photo-lightbox" onClick={() => setLightbox(false)}><button aria-label="Хаах"><X size={22} /></button><img src={current.src} alt={`Бидний ${current.id} дугаартай зураг`} /><span>{String(active + 1).padStart(2, '0')} / {memories.length}</span></div>}
    {letterOpen && <div className="modal-backdrop" onClick={() => setLetterOpen(false)}><article className="letter-modal festive-letter" onClick={(e) => e.stopPropagation()}><button className="close-modal" onClick={() => setLetterOpen(false)} aria-label="Хаах"><X size={19} /></button><span className="modal-star">✦ ❄ ✦</span><p className="overline">ХАЙРДАА</p><h2>Шинэ жилийн захиа</h2><div className="modal-rule" /><div className="letter-scroll"><p>Ирж буй 2027 он чиний минь хувьд олон сайхан боломж, шинэ эхлэлээр дүүрэн байгаасай. Хүсэж байсан ажилдаа орж, хийж байгаа зүйлдээ улам их амжилт гаргаж, өөрийнхөө хүсдэг амьдрал руу бага багаар ойртоосой. Заримдаа ядарч, шантрах үе гарсан ч өөртөө итгэх итгэлээ битгий алдаарай. Чи минь хүссэн бүхэндээ хүрч чадна гэдэгт би итгэдэг. Бас энэ жил бид хоёрт хамтдаа очиж үзэх шинэ газрууд, туршиж үзэх шинэ зүйлс, инээж дурсах олон сайхан мөчүүдийг авчраасай гэж хүсэж байна.</p><p>Хэрвээ надад цаг хугацааг буцаагаад, бүхнийг эхнээс нь дахин сонгох боломж олдвол би чамтайгаа дахиад л учрахыг хүснэ. Учир нь энэ дөрвөн жилийн хугацаанд чи миний амьдралд ямар их үнэ цэнтэй хүн болсныг би улам их ойлгосон.</p><p>Цаашдаа ч бид хоёрын түүх олон гоё хуудсаар үргэлжлээсэй. Өнөөдрийнхөөсөө илүү их ойлголцож, нэг нэгнээ хайрлаж, дэмжиж, хамтдаа мөрөөдсөн зүйлсээ бодит болгоосой. Нэг өдөр эргээд энэ бүхнийг хараад “Бид хоёр олон сайхан зүйлийг хамтдаа бүтээж дээ” гэж инээмсэглэн ярьдаг болоосой.</p><p>Миний хажууд байсанд, намайг хайрласанд, энэ дөрвөн жилийг минь ийм олон нандин дурсамжаар дүүргэсэнд баярлалаа. Ирэх бүх он жилүүдэд чинийхээ хажууд байж, баяр баясгалан, амжилт, аз жаргалыг чинь хамтдаа хуваалцахыг хүсэж байна.</p><p className="letter-final">Дахиад нэг шинэ жил, дахиад нэг шинэ дурсамж, дахиад л чи бид хоёр. Чамдаа шинэ жилийн мэнд хүргэе. Маш их хайртай шүү. ♡</p></div><p className="signature">Үргэлж чинийх ♡</p></article></div>}
    <nav className="page-nav" aria-label="Хуудасны хэсгүүд">{Array.from({ length: 7 }, (_, i) => <button key={i} className={i === currentSection ? 'nav-dot on' : 'nav-dot'} onClick={() => go(i)} aria-label={`${i + 1}-р хэсэг`} />)}</nav>
  </main>;
}

createRoot(document.getElementById('root')).render(<App />);
