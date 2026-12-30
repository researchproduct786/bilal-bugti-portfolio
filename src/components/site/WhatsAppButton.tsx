import { site } from '@/data/site';
const message = encodeURIComponent("Hi Bilal, I'm interested in your services. I'd like to discuss a project.");
export function WhatsAppButton() {
 if(!site.whatsapp)return null;
 return (
  <a className="wa-float" href={'https://wa.me/'+site.whatsapp+'?text='+message} target="_blank" rel="noopener noreferrer" aria-label="Chat with Bilal on WhatsApp">
   <svg viewBox="0 0 32 32" aria-hidden="true">
    <path d="M16 3.4A12.2 12.2 0 0 0 5.5 21.8L4 28l6.4-1.7A12.2 12.2 0 1 0 16 3.4Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
    <path d="M12.1 10.3c-.4-.8-.8-.8-1.1-.8h-.9c-.3 0-.8.1-1.2.6-.4.5-1.6 1.6-1.6 3.8s1.6 4.4 1.8 4.7c.2.3 3.1 5 7.6 6.8 3.7 1.5 4.5 1.1 5.3 1 .8-.1 2.6-1.1 3-2.1.4-1 .4-1.9.3-2.1-.1-.2-.4-.3-.9-.6s-2.6-1.3-3-1.4c-.4-.2-.7-.2-1 .2-.3.4-1.1 1.4-1.4 1.7-.3.3-.5.3-1 .1-.5-.3-2-.8-3.8-2.4-1.4-1.2-2.4-2.7-2.7-3.2-.3-.5 0-.7.2-.9l.7-.8c.2-.3.3-.5.5-.8.2-.3.1-.6 0-.8l-1.1-2.9Z" fill="currentColor" transform="translate(3 -1) scale(.83)"/>
   </svg><span>WhatsApp</span>
  </a>
 );
}
