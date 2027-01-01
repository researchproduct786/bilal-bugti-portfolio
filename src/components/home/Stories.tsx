'use client';

import { useEffect, useRef, useState } from 'react';

// Illustrative scenarios with generated photos: not real clients, no results claimed.
const IDS = ['clinic', 'restaurant', 'store'] as const;

type Story = { name: string; before: string; after: string; alerts: [string, string, string]; bot: string; done: string };
type Copy = { title: string; tag: string; before: string; after: string; s: [Story, Story, Story]; m: [string, string, string, string] };

const st = (name: string, before: string, after: string, alerts: [string, string, string], bot: string, done: string): Story =>
  ({ name, before, after, alerts, bot, done });

const COPY: Record<string, Copy> = {
  en: { title: 'Your phone rings. Who answers?', tag: 'Example story · not a real client', before: 'Without a system', after: 'With your assistant',
    s: [
      st('Munir · Clinic', 'Busy with a patient. The caller gives up.', 'The call is answered and the slot is booked.', ['Missed call', 'Missed call (2)', '“Can I come at 3?”'], 'Hello! 3:00 PM is free. Shall I book it?', 'Booked · 3:00 PM'),
      st('Maria · Restaurant', 'Both hands full. Orders slip away.', 'Every order is taken and sent to the kitchen.', ['Incoming call…', 'Missed order', '“Table for 4?”'], 'Got it: 2 pastas, 1 burger.', 'Sent to kitchen'),
      st('Alex · Online store', '2 AM. Messages pile up unanswered.', 'Customers get replies while you sleep.', ['“Where is my order?”', '“Is it in stock?”', '12 unread'], 'Your parcel is on the way!', 'All replied')],
    m: ['You sleep. It replies.', 'One call. Booked.', 'Everything in one place.', 'Working with businesses worldwide.'] },
  ar: { title: 'هاتفك يرن. من يرد؟', tag: 'قصة توضيحية · ليست لعميل حقيقي', before: 'بدون نظام', after: 'مع مساعدك',
    s: [
      st('منير · عيادة', 'مشغول مع مريض. المتصل ييأس.', 'يتم الرد وحجز الموعد.', ['مكالمة فائتة', 'مكالمة فائتة (٢)', '«هل الساعة ٣ متاحة؟»'], 'مرحباً! الساعة ٣ متاحة. هل أحجزها؟', 'تم الحجز · ٣:٠٠'),
      st('ماريا · مطعم', 'يداها مشغولتان والطلبات تضيع.', 'كل طلب يُسجَّل ويصل للمطبخ.', ['مكالمة واردة…', 'طلب ضائع', '«طاولة لأربعة؟»'], 'تم: ٢ باستا و١ برجر.', 'أُرسل للمطبخ'),
      st('أليكس · متجر', 'الثانية فجراً والرسائل بلا رد.', 'العملاء يتلقون الرد وأنت نائم.', ['«أين طلبي؟»', '«هل هو متوفر؟»', '١٢ غير مقروءة'], 'طردك في الطريق!', 'تم الرد على الكل')],
    m: ['أنت تنام وهو يرد.', 'مكالمة واحدة وتم الحجز.', 'كل شيء في مكان واحد.', 'نعمل مع الشركات حول العالم.'] },
  es: { title: 'Suena tu teléfono. ¿Quién contesta?', tag: 'Historia de ejemplo · no es un cliente real', before: 'Sin sistema', after: 'Con tu asistente',
    s: [
      st('Munir · Clínica', 'Está con un paciente. Quien llama se rinde.', 'Se contesta la llamada y se reserva la cita.', ['Llamada perdida', 'Llamada perdida (2)', '«¿Puedo ir a las 3?»'], '¡Hola! Las 15:00 están libres. ¿Reservo?', 'Reservado · 15:00'),
      st('Maria · Restaurante', 'Manos ocupadas. Los pedidos se escapan.', 'Cada pedido llega a la cocina.', ['Llamada entrante…', 'Pedido perdido', '«¿Mesa para 4?»'], 'Anotado: 2 pastas, 1 hamburguesa.', 'Enviado a cocina'),
      st('Alex · Tienda online', '2 a. m. Mensajes sin respuesta.', 'Tus clientes reciben respuesta mientras duermes.', ['«¿Dónde está mi pedido?»', '«¿Hay stock?»', '12 sin leer'], '¡Tu paquete va en camino!', 'Todo respondido')],
    m: ['Tú duermes. Él responde.', 'Una llamada. Reservado.', 'Todo en un solo lugar.', 'Trabajo con negocios de todo el mundo.'] },
  de: { title: 'Ihr Telefon klingelt. Wer geht ran?', tag: 'Beispielgeschichte · kein echter Kunde', before: 'Ohne System', after: 'Mit Ihrem Assistenten',
    s: [
      st('Munir · Praxis', 'Er behandelt gerade. Der Anrufer gibt auf.', 'Der Anruf wird angenommen und der Termin gebucht.', ['Verpasster Anruf', 'Verpasster Anruf (2)', '„Geht 15 Uhr?“'], 'Hallo! 15 Uhr ist frei. Soll ich buchen?', 'Gebucht · 15:00'),
      st('Maria · Restaurant', 'Beide Hände voll. Bestellungen gehen unter.', 'Jede Bestellung landet in der Küche.', ['Eingehender Anruf…', 'Verpasste Bestellung', '„Tisch für 4?“'], 'Notiert: 2× Pasta, 1× Burger.', 'An die Küche gesendet'),
      st('Alex · Onlineshop', '2 Uhr nachts. Nachrichten bleiben liegen.', 'Kunden bekommen Antworten, während Sie schlafen.', ['„Wo ist mein Paket?“', '„Noch auf Lager?“', '12 ungelesen'], 'Ihr Paket ist unterwegs!', 'Alles beantwortet')],
    m: ['Sie schlafen. Er antwortet.', 'Ein Anruf. Gebucht.', 'Alles an einem Ort.', 'Für Unternehmen weltweit.'] },
  fr: { title: 'Votre téléphone sonne. Qui répond ?', tag: 'Histoire d’exemple · pas un vrai client', before: 'Sans système', after: 'Avec votre assistant',
    s: [
      st('Munir · Clinique', 'Il soigne un patient. L’appelant abandonne.', 'On répond et le créneau est réservé.', ['Appel manqué', 'Appel manqué (2)', '« À 15 h, possible ? »'], 'Bonjour ! 15 h est libre. Je réserve ?', 'Réservé · 15:00'),
      st('Maria · Restaurant', 'Les mains prises. Des commandes se perdent.', 'Chaque commande arrive en cuisine.', ['Appel entrant…', 'Commande manquée', '« Une table pour 4 ? »'], 'Noté : 2 pâtes, 1 burger.', 'Envoyé en cuisine'),
      st('Alex · Boutique en ligne', '2 h du matin. Les messages s’accumulent.', 'Vos clients ont une réponse pendant que vous dormez.', ['« Où est mon colis ? »', '« En stock ? »', '12 non lus'], 'Votre colis est en route !', 'Tout est répondu')],
    m: ['Vous dormez. Il répond.', 'Un appel. Réservé.', 'Tout au même endroit.', 'Au service d’entreprises du monde entier.'] },
  zh: { title: '电话响了，谁来接？', tag: '示例故事 · 并非真实客户', before: '没有系统', after: '有了智能助手',
    s: [
      st('Munir · 诊所', '正在看诊，来电者放弃了。', '电话有人接，预约完成。', ['未接来电', '未接来电 (2)', '“三点可以吗？”'], '您好！下午三点有空，帮您预约吗？', '已预约 · 15:00'),
      st('Maria · 餐厅', '双手没空，订单流失。', '每个订单都送到厨房。', ['来电中…', '漏单', '“有四人桌吗？”'], '好的：两份意面，一份汉堡。', '已发送厨房'),
      st('Alex · 网店', '凌晨两点，消息无人回复。', '您睡觉时客户也能得到回复。', ['“我的订单呢？”', '“有货吗？”', '12 条未读'], '您的包裹正在路上！', '全部已回复')],
    m: ['您休息，它回复。', '一通电话，预约完成。', '一切尽在一处。', '服务全球企业。'] },
};

function Bot() {
  return (
    <svg className="st-bot" viewBox="0 0 64 72" aria-hidden="true">
      <line x1="32" y1="4" x2="32" y2="13" stroke="#c8f169" strokeWidth="3" />
      <circle className="st-antenna" cx="32" cy="5" r="4" fill="#c8f169" />
      <rect x="8" y="13" width="48" height="34" rx="15" fill="#f4f6f1" />
      <rect x="15" y="21" width="34" height="18" rx="9" fill="#101411" />
      <circle className="st-eye" cx="25" cy="30" r="3.5" fill="#5ef2c0" />
      <circle className="st-eye" cx="39" cy="30" r="3.5" fill="#5ef2c0" />
      <rect x="17" y="49" width="30" height="21" rx="10" fill="#f4f6f1" />
      <circle cx="32" cy="59" r="4" fill="#c8f169" />
    </svg>
  );
}

function Scene({ id, story, copy }: { id: string; story: Story; copy: Copy }) {
  const ref = useRef<HTMLDivElement>(null);
  const [after, setAfter] = useState(false);
  const [visible, setVisible] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Plays by itself while on screen, until the visitor chooses a side.
  useEffect(() => {
    if (!visible || touched || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setTimeout(() => setAfter((a) => !a), 4200);
    return () => window.clearTimeout(t);
  }, [visible, touched, after]);

  const pick = (value: boolean) => { setTouched(true); setAfter(value); };

  return (
    <article className={`st-story${after ? ' is-after' : ''}${visible ? ' is-live' : ''}`}>
      <div className="st-scene" ref={ref}>
        <img src={`/img/stories/${id}-before.webp`} alt={story.before} loading="lazy" />
        <img className="st-img-after" src={`/img/stories/${id}-after.webp`} alt={story.after} loading="lazy" />
        <div className="st-alerts" aria-hidden={after}>
          {story.alerts.map((a, i) => <span key={a} style={{ animationDelay: `${i * 0.7}s` }}><i>{i === 2 ? '💬' : '📞'}</i>{a}</span>)}
        </div>
        <div className="st-answer" aria-hidden={!after}>
          <Bot />
          <div>
            <p>{story.bot}</p>
            <strong>✓ {story.done}</strong>
          </div>
        </div>
      </div>
      <div className="st-text">
        <h3>{story.name}</h3>
        <div className="st-switch">
          <button type="button" aria-pressed={!after} onClick={() => pick(false)}>{copy.before}</button>
          <button type="button" aria-pressed={after} onClick={() => pick(true)}>{copy.after}</button>
        </div>
        <p aria-live={touched ? 'polite' : 'off'}>{after ? story.after : story.before}</p>
        <small>{copy.tag}</small>
      </div>
    </article>
  );
}

export function Stories() {
  const [lang, setLang] = useState('en');
  useEffect(() => setLang(window.location.pathname.split('/')[1] || 'en'), []);
  const c = COPY[lang] ?? COPY.en;
  return (
    <section className="st" aria-labelledby="st-title">
      <div className="ed-wrap">
        <h2 id="st-title">{c.title}</h2>
        {IDS.map((id, i) => <Scene key={id} id={id} story={c.s[i]} copy={c} />)}
        <div className="st-moments">
          {['sleep', 'booking', 'desk', 'world'].map((img, i) => (
            <figure key={img}>
              <img src={`/img/stories/${img}.webp`} alt="" loading="lazy" />
              <figcaption>{c.m[i]}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
