'use client';

import { useEffect, useState } from 'react';

// Illustrative scenarios only: not real clients, no results claimed.
const IDS = ['clinic', 'restaurant', 'store'];
type Copy = { tag: string; title: string; before: string; after: string; s: [string, string, string][] };
const COPY: Record<string, Copy> = {
  en: { tag: 'Example story · not a real client', title: 'Could this be your day?', before: 'Before', after: 'With a system', s: [
    ['Munir · Clinic', 'Calls ring while he is with patients. Messages wait until night.', 'An agent answers, books the slot and tells him.'],
    ['Maria · Restaurant', 'Orders arrive in four apps. Some get missed.', 'Every order lands in one list for the kitchen.'],
    ['Alex · Online store', '“Where is my order?” all day long.', 'Customers get the status automatically.']] },
  ar: { tag: 'قصة توضيحية · ليست لعميل حقيقي', title: 'هل يشبه هذا يومك؟', before: 'قبل', after: 'مع النظام', s: [
    ['منير · عيادة', 'المكالمات ترنّ وهو مع المرضى، والرسائل تنتظر حتى الليل.', 'وكيل ذكي يرد ويحجز الموعد ويبلغه.'],
    ['ماريا · مطعم', 'الطلبات تصل من أربعة تطبيقات وبعضها يضيع.', 'كل الطلبات في قائمة واحدة للمطبخ.'],
    ['أليكس · متجر', '«أين طلبي؟» طوال اليوم.', 'يصل العميل حالة طلبه تلقائياً.']] },
  es: { tag: 'Historia de ejemplo · no es un cliente real', title: '¿Se parece a tu día?', before: 'Antes', after: 'Con un sistema', s: [
    ['Munir · Clínica', 'El teléfono suena mientras atiende. Los mensajes esperan.', 'Un agente responde, reserva y le avisa.'],
    ['Maria · Restaurante', 'Pedidos en cuatro apps. Algunos se pierden.', 'Todos los pedidos en una lista para la cocina.'],
    ['Alex · Tienda online', '«¿Dónde está mi pedido?» todo el día.', 'El cliente recibe el estado solo.']] },
  de: { tag: 'Beispielgeschichte · kein echter Kunde', title: 'Kennen Sie so einen Tag?', before: 'Vorher', after: 'Mit System', s: [
    ['Munir · Praxis', 'Es klingelt während der Behandlung. Nachrichten warten.', 'Ein Agent antwortet, bucht und meldet es ihm.'],
    ['Maria · Restaurant', 'Bestellungen aus vier Apps. Manche gehen unter.', 'Alle Bestellungen in einer Liste für die Küche.'],
    ['Alex · Onlineshop', '„Wo ist meine Bestellung?“ den ganzen Tag.', 'Kunden erhalten den Status automatisch.']] },
  fr: { tag: 'Histoire d’exemple · pas un vrai client', title: 'Cela ressemble à votre journée ?', before: 'Avant', after: 'Avec un système', s: [
    ['Munir · Clinique', 'Le téléphone sonne pendant les soins. Les messages attendent.', 'Un agent répond, réserve et le prévient.'],
    ['Maria · Restaurant', 'Des commandes sur quatre applis. Certaines se perdent.', 'Toutes les commandes dans une liste pour la cuisine.'],
    ['Alex · Boutique en ligne', '« Où est ma commande ? » toute la journée.', 'Le client reçoit le statut automatiquement.']] },
  zh: { tag: '示例故事 · 并非真实客户', title: '这像你的一天吗？', before: '之前', after: '有了系统', s: [
    ['Munir · 诊所', '看诊时电话响个不停，消息拖到晚上。', '智能助手回复、预约并通知他。'],
    ['Maria · 餐厅', '订单来自四个应用，偶尔漏单。', '所有订单汇总成一张清单给厨房。'],
    ['Alex · 网店', '整天被问“我的订单呢？”', '客户自动收到订单状态。']] },
};

export function Stories() {
  const [lang, setLang] = useState('en');
  useEffect(() => setLang(window.location.pathname.split('/')[1] || 'en'), []);
  const c = COPY[lang] ?? COPY.en;
  const pic = (id: string, when: string) => ({ backgroundImage: `url(/img/stories/${id}-${when}.webp), linear-gradient(135deg, #2a3330, #101411)` });
  return (
    <section className="st" aria-labelledby="st-title">
      <h2 id="st-title">{c.title}</h2>
      <div className="st-row">
        {c.s.map(([name, before, after], i) => (
          <article key={IDS[i]} className="st-card">
            <small>{c.tag}</small>
            <h3>{name}</h3>
            <div className="st-pic" style={pic(IDS[i], 'before')}><b>{c.before}</b></div>
            <p>{before}</p>
            <div className="st-pic" style={pic(IDS[i], 'after')}><b className="ok">{c.after}</b></div>
            <p>{after}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
