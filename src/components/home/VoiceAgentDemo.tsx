'use client';
import { useEffect, useMemo, useState, type CSSProperties } from 'react';

type Scenario = 'clinic' | 'restaurant' | 'orders';
type Tone = 'warm' | 'clear' | 'energetic';
type Language = 'en-US' | 'en-GB' | 'ur-PK' | 'de-DE' | 'zh-CN' | 'ar-SA' | 'ru-RU';

const languages: { value: Language; label: string }[] = [
  { value: 'en-US', label: 'English · US' },
  { value: 'en-GB', label: 'English · UK' },
  { value: 'ur-PK', label: 'Urdu · Pakistan' },
  { value: 'de-DE', label: 'German' },
  { value: 'zh-CN', label: 'Chinese · Mandarin' },
  { value: 'ar-SA', label: 'Arabic' },
  { value: 'ru-RU', label: 'Russian' },
];

const scripts: Record<Language, Record<Scenario, string>> = {
  'en-US': {
    clinic: 'Thank you for calling the clinic. I can help you book, move or cancel an appointment. What treatment would you like to ask about?',
    restaurant: 'Thank you for calling. I can help reserve a table. How many guests will be joining you, and what time works best?',
    orders: 'Hello. I can help check availability and confirm your order. Which item would you like, and how many do you need?',
  },
  'en-GB': {
    clinic: 'Thank you for calling the clinic. I can help you book, move or cancel an appointment. What treatment would you like to ask about?',
    restaurant: 'Thank you for calling. I can help reserve a table. How many guests will be joining you, and what time would suit you?',
    orders: 'Hello. I can check availability and help confirm your order. Which item would you like, and how many do you need?',
  },
  'ur-PK': {
    clinic: 'کلینک سے رابطہ کرنے کا شکریہ۔ میں آپ کی اپائنٹمنٹ بک یا تبدیل کر سکتا ہوں۔ آپ کس علاج کے بارے میں معلومات چاہتے ہیں؟',
    restaurant: 'رابطہ کرنے کا شکریہ۔ میں آپ کے لیے ٹیبل بک کر سکتا ہوں۔ کتنے افراد آئیں گے اور آپ کس وقت آنا چاہیں گے؟',
    orders: 'السلام علیکم۔ میں آپ کے آرڈر کی دستیابی چیک کرکے تصدیق کر سکتا ہوں۔ آپ کو کون سی چیز اور کتنی مقدار چاہیے؟',
  },
  'de-DE': {
    clinic: 'Vielen Dank für Ihren Anruf. Ich helfe Ihnen gerne, einen Termin zu buchen, zu ändern oder abzusagen. Welche Behandlung interessiert Sie?',
    restaurant: 'Vielen Dank für Ihren Anruf. Gerne reserviere ich einen Tisch für Sie. Für wie viele Personen und um wie viel Uhr?',
    orders: 'Guten Tag. Ich prüfe gerne die Verfügbarkeit und helfe Ihnen, Ihre Bestellung zu bestätigen. Welchen Artikel und welche Menge benötigen Sie?',
  },
  'zh-CN': {
    clinic: '感谢您致电诊所。我可以帮您预约、修改或取消预约。请问您想咨询哪种治疗服务？',
    restaurant: '感谢您的来电。我可以帮您预订餐桌。请问有几位客人，您希望几点到店？',
    orders: '您好，我可以帮您查询库存并确认订单。请问您需要什么商品，数量是多少？',
  },
  'ar-SA': {
    clinic: 'شكراً لاتصالك بالعيادة. يمكنني مساعدتك في حجز الموعد أو تغييره أو إلغائه. ما العلاج الذي ترغب في الاستفسار عنه؟',
    restaurant: 'شكراً لاتصالك بنا. يمكنني حجز طاولة لك. كم عدد الضيوف، وما الوقت المناسب لكم؟',
    orders: 'مرحباً، يمكنني التحقق من توفر المنتج ومساعدتك في تأكيد الطلب. ما المنتج والكمية المطلوبة؟',
  },
  'ru-RU': {
    clinic: 'Спасибо за звонок в клинику. Я помогу записаться на приём, перенести или отменить запись. Какая процедура вас интересует?',
    restaurant: 'Спасибо за звонок. Я помогу забронировать столик. Сколько будет гостей и на какое время оформить бронь?',
    orders: 'Здравствуйте. Я могу проверить наличие товара и помочь подтвердить заказ. Какой товар и в каком количестве вам нужен?',
  },
};

const tones: Record<Tone, { label: string; rate: number; pitch: number }> = {
  warm: { label: 'Warm', rate: .93, pitch: 1.08 },
  clear: { label: 'Professional', rate: .96, pitch: 1 },
  energetic: { label: 'Upbeat', rate: 1.04, pitch: 1.1 },
};

export function VoiceAgentDemo() {
  const [scenario, setScenario] = useState<Scenario>('clinic');
  const [language, setLanguage] = useState<Language>('en-US');
  const [tone, setTone] = useState<Tone>('warm');
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [supported, setSupported] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [status, setStatus] = useState('Choose a use case and language, then play the sample.');
  const script = useMemo(() => scripts[language][scenario], [language, scenario]);

  useEffect(() => {
    if (!('speechSynthesis' in window)) {
      setSupported(false);
      setStatus('Voice playback is not supported in this browser.');
      return;
    }
    const synth = window.speechSynthesis;
    const refresh = () => setVoices(synth.getVoices());
    refresh();
    synth.addEventListener('voiceschanged', refresh);
    return () => {
      synth.cancel();
      synth.removeEventListener('voiceschanged', refresh);
    };
  }, []);

  const stop = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setPlaying(false);
    setStatus('Voice sample stopped.');
  };

  const play = () => {
    if (!supported || !('speechSynthesis' in window)) {
      setStatus('This browser does not support voice playback.');
      return;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    try {
      const utterance = new SpeechSynthesisUtterance(script);
      utterance.lang = language;
      const shortLang = language.split('-')[0].toLowerCase();
      const voice = voices.find(v => v.lang.toLowerCase() === language.toLowerCase())
        ?? voices.find(v => v.lang.toLowerCase().startsWith(shortLang));
      if (voice) utterance.voice = voice;
      utterance.rate = tones[tone].rate;
      utterance.pitch = tones[tone].pitch;
      utterance.onstart = () => {
        setPlaying(true);
        setStatus('Speaking in ' + languages.find(v => v.value === language)?.label + '.');
      };
      utterance.onend = () => {
        setPlaying(false);
        setStatus('Sample complete. Try another language or business scenario.');
      };
      utterance.onerror = () => {
        setPlaying(false);
        setStatus('Playback failed. This device may not have a voice installed for this language.');
      };
      synth.speak(utterance);
      setStatus('Preparing voice sample…');
    } catch {
      setPlaying(false);
      setStatus('Voice playback could not start on this device.');
    }
  };

  return (
    <div className="ed-voice-demo" aria-label="Interactive multilingual voice assistant preview">
      <div className="ed-voice-top"><span><i /> VOICE AGENT · LIVE PREVIEW</span><span>7 LANGUAGE OPTIONS</span></div>
      <div className="ed-voice-main">
        <div className="ed-voice-orb" aria-hidden="true"><span /><span /><span /></div>
        <p className="ed-voice-label">THE FIRST CONVERSATION</p><h4>Always ready to answer.</h4>
        <div className={'ed-voice-wave ' + (playing ? 'is-speaking' : '')} aria-hidden="true">
          {Array.from({ length: 32 }, (_, i) => <i key={i} style={{ '--bar': (8 + ((i * 17) % 23)) + 'px' } as CSSProperties} />)}
        </div>
        <div className="ed-voice-script"><small>SAMPLE RESPONSE</small><p>“{script}”</p></div>
      </div>
      <div className="ed-voice-controls">
        <label><span>BUSINESS</span><select value={scenario} onChange={e => { stop(); setScenario(e.target.value as Scenario); }}><option value="clinic">Clinic appointment</option><option value="restaurant">Restaurant booking</option><option value="orders">Order enquiry</option></select></label>
        <label><span>LANGUAGE / ACCENT</span><select value={language} onChange={e => { stop(); setLanguage(e.target.value as Language); }}>{languages.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}</select></label>
        <label><span>VOICE STYLE</span><select value={tone} onChange={e => { stop(); setTone(e.target.value as Tone); }}>{Object.entries(tones).map(([value, item]) => <option key={value} value={value}>{item.label}</option>)}</select></label>
        <button type="button" className="ed-voice-play" onClick={playing ? stop : play} disabled={!supported}>{playing ? 'Stop voice' : 'Play voice sample'} <span aria-hidden="true">{playing ? '■' : '▶'}</span></button>
        <p className="ed-voice-status" role="status" aria-live="polite">{status}</p>
      </div>
      <div className="ed-voice-foot">Uses your device’s installed speech voice. Availability and accent quality depend on the browser and device. No microphone, live call or cloud API is used.</div>
    </div>
  );
}
