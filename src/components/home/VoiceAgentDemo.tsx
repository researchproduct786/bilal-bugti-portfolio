'use client';
import { useEffect, useMemo, useState, type CSSProperties } from 'react';
type Scenario = 'clinic' | 'restaurant' | 'orders';
type Tone = 'warm' | 'clear' | 'energetic';
const scripts: Record<Scenario, string> = {
 clinic: 'Thank you for calling the clinic. I can help you book, move or cancel an appointment. May I know which treatment you need?',
 restaurant: 'Thank you for calling. I can help reserve a table. How many guests will be joining you, and what time works best?',
 orders: 'Hello. I can help check availability and confirm your order. Please tell me which item and quantity you need.',
};
const languages = [{value:'en-US',label:'English · US'},{value:'en-GB',label:'English · UK'},{value:'ur-PK',label:'Urdu · Pakistan'},{value:'ar-SA',label:'Arabic'}];
const tones: Record<Tone,{label:string;rate:number;pitch:number}> = {
 warm:{label:'Warm',rate:.93,pitch:1.08}, clear:{label:'Professional',rate:.96,pitch:1}, energetic:{label:'Upbeat',rate:1.04,pitch:1.1}
};
export function VoiceAgentDemo() {
 const [scenario,setScenario]=useState<Scenario>('clinic');
 const [language,setLanguage]=useState('en-US');
 const [tone,setTone]=useState<Tone>('warm');
 const [voices,setVoices]=useState<SpeechSynthesisVoice[]>([]);
 const [supported,setSupported]=useState(true);
 const [playing,setPlaying]=useState(false);
 const [status,setStatus]=useState('Choose a use case, then play the voice sample.');
 const script=useMemo(()=>scripts[scenario],[scenario]);
 useEffect(()=>{
  if(!('speechSynthesis' in window)){setSupported(false);setStatus('Voice playback is not supported in this browser.');return;}
  const synth=window.speechSynthesis;
  const refresh=()=>setVoices(synth.getVoices());
  refresh();synth.addEventListener('voiceschanged',refresh);
  return ()=>{synth.cancel();synth.removeEventListener('voiceschanged',refresh);};
 },[]);
 const stop=()=>{if('speechSynthesis' in window)window.speechSynthesis.cancel();setPlaying(false);setStatus('Voice sample stopped.');};
 const play=()=>{
  if(!supported||!('speechSynthesis' in window)){setStatus('This browser does not support voice playback.');return;}
  const synth=window.speechSynthesis;synth.cancel();
  try{
   const utterance=new SpeechSynthesisUtterance(script);utterance.lang=language;
   const shortLang=language.split('-')[0].toLowerCase();
   const voice=voices.find(v=>v.lang.toLowerCase()===language.toLowerCase())??voices.find(v=>v.lang.toLowerCase().startsWith(shortLang));
   if(voice)utterance.voice=voice;
   utterance.rate=tones[tone].rate;utterance.pitch=tones[tone].pitch;
   utterance.onstart=()=>{setPlaying(true);const label=languages.find(v=>v.value===language)?.label??language;setStatus('Speaking in '+label+'.');};
   utterance.onend=()=>{setPlaying(false);setStatus('Sample complete. Try another language or scenario.');};
   utterance.onerror=()=>{setPlaying(false);setStatus('Playback failed. Check the voice settings available on this device.');};
   synth.speak(utterance);setStatus('Preparing voice sample…');
  }catch{setPlaying(false);setStatus('Voice playback could not start on this device.');}
 };
 return (
  <div className="ed-voice-demo" aria-label="Interactive voice assistant preview">
   <div className="ed-voice-top"><span><i/> VOICE AGENT · LIVE PREVIEW</span><span>LOCAL DEVICE VOICE</span></div>
   <div className="ed-voice-main">
    <div className="ed-voice-orb" aria-hidden="true"><span/><span/><span/></div>
    <p className="ed-voice-label">THE FIRST CONVERSATION</p><h4>Always ready to answer.</h4>
    <div className={'ed-voice-wave '+(playing?'is-speaking':'')} aria-hidden="true">
     {Array.from({length:32},(_,i)=><i key={i} style={{'--bar':(8+((i*17)%23))+'px'} as CSSProperties}/>)}
    </div>
    <div className="ed-voice-script"><small>SAMPLE RESPONSE</small><p>“{script}”</p></div>
   </div>
   <div className="ed-voice-controls">
    <label><span>BUSINESS</span><select value={scenario} onChange={e=>{stop();setScenario(e.target.value as Scenario);}}><option value="clinic">Clinic appointment</option><option value="restaurant">Restaurant booking</option><option value="orders">Order enquiry</option></select></label>
    <label><span>LANGUAGE / ACCENT</span><select value={language} onChange={e=>{stop();setLanguage(e.target.value);}}>{languages.map(v=><option key={v.value} value={v.value}>{v.label}</option>)}</select></label>
    <label><span>VOICE STYLE</span><select value={tone} onChange={e=>{stop();setTone(e.target.value as Tone);}}>{Object.entries(tones).map(([value,item])=><option key={value} value={value}>{item.label}</option>)}</select></label>
    <button type="button" className="ed-voice-play" onClick={playing?stop:play} disabled={!supported}>{playing?'Stop voice':'Play voice sample'} <span aria-hidden="true">{playing?'■':'▶'}</span></button>
    <p className="ed-voice-status" role="status" aria-live="polite">{status}</p>
   </div>
   <div className="ed-voice-foot">Uses the voice installed on your device. No microphone, live call or cloud API is used.</div>
  </div>
 );
}
