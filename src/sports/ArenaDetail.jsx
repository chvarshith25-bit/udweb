import { useLayoutEffect, useRef, useState } from 'react';
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import ArenaGraphic from './ArenaGraphic';
import ArenaOpening from './ArenaOpening';

const pending = 'To be announced';
export default function ArenaDetail({ sport, onDismiss, opener }) {
  const event=sport.event;
  const dialog=useRef(null);
  const content=useRef(null);
  const [imageIndex,setImageIndex]=useState(0);
  const [failedSrc,setFailedSrc]=useState(null);
  const images=event.images??[];
  const image=images[imageIndex];
  useLayoutEffect(()=>{
    const el=dialog.current;
    const savedY=window.scrollY;
    const previousOverflow=document.body.style.overflow;
    const previousPadding=document.body.style.paddingRight;
    const gap=innerWidth-document.documentElement.clientWidth;
    document.body.style.overflow='hidden';
    if(gap)document.body.style.paddingRight=`${parseFloat(getComputedStyle(document.body).paddingRight)+gap}px`;
    el.showModal();
    return()=>{
      if(el.open)el.close();
      document.body.style.overflow=previousOverflow;document.body.style.paddingRight=previousPadding;
      requestAnimationFrame(()=>{
        const current=document.activeElement;
        const canReturn=!current||current===document.body||current===opener||!current.isConnected||el.contains(current);
        if(!el.open && opener?.isConnected && canReturn){window.scrollTo({top:savedY,left:0,behavior:'instant'});opener.focus({preventScroll:true});}
      });
    };
  },[opener]);
  const close=()=>dialog.current.close();
  const time=event.startTime?`${event.startTime}${event.endTime?` – ${event.endTime}`:''} IST`:pending;
  return <dialog ref={dialog} className={`takeover-detail takeover-detail-${sport.id}`} style={{'--arena-accent':sport.accent}} aria-labelledby="takeover-detail-title" aria-describedby="takeover-detail-description" onClose={()=>{if(!dialog.current?.open)onDismiss()}} onCancel={e=>{e.preventDefault();close()}} onKeyDown={e=>{
    if(e.key!=='Tab')return;
    const controls=[...e.currentTarget.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex="0"]')].filter(control=>control.getClientRects().length&&!control.closest('[inert]')&&getComputedStyle(control).visibility!=='hidden');
    const first=controls[0],last=controls.at(-1);
    if((e.shiftKey&&document.activeElement===first)||(!e.shiftKey&&document.activeElement===last)){e.preventDefault();(e.shiftKey?last:first)?.focus()}
  }} onClick={e=>{
    if(e.target!==e.currentTarget)return;const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();
  }}>
    <header className="takeover-detail-header"><span>UDHBHAV 2K27 / EXPERIENCE {sport.number}</span><span>{sport.cue}</span><button type="button" onClick={close} aria-label="Close Sports event details"><X size={23} aria-hidden="true"/></button></header>
    <div className="takeover-detail-stage"><div ref={content} className="takeover-detail-scroll"><div className="takeover-detail-body">
      <div className="takeover-detail-media">
        {image && failedSrc!==image.src ? <img src={image.src} alt={image.alt||event.title} onError={()=>setFailedSrc(image.src)} width="720" height="960"/> : <div className="takeover-photo-study"><span>UD / ARENA {sport.number}</span><ArenaGraphic sport={sport.id}/><strong>{event.title}</strong><p>Original arena study / Event photography coming soon.</p></div>}
        {image&&failedSrc!==image.src&&<span className="takeover-photo-credit">Supplied imagery / Event details unconfirmed</span>}
        {images.length>1 && <div className="takeover-gallery-controls"><button type="button" aria-label="Previous event image" onClick={()=>setImageIndex((imageIndex+images.length-1)%images.length)}><ChevronLeft aria-hidden="true"/></button><span>{imageIndex+1} / {images.length}</span><button type="button" aria-label="Next event image" onClick={()=>setImageIndex((imageIndex+1)%images.length)}><ChevronRight aria-hidden="true"/></button></div>}

      </div>
      <div className="takeover-detail-info"><p className="takeover-detail-kicker">{sport.cue} / Sports</p><h2 id="takeover-detail-title">{event.title}</h2><p id="takeover-detail-description">{event.description}</p>
        <dl className="takeover-event-facts"><div><dt>Time</dt><dd>{time}</dd></div><div><dt>Venue</dt><dd>{event.venue||pending}</dd></div></dl>
        <section className="takeover-coordinators" aria-label="Event coordinators"><h3>Your event coordinators</h3>{event.coordinators.map((person,i)=><div key={`coordinator-${i}`}><span>0{i+1}</span><p><span>{person.name||'Name to be announced'}</span>{person.phone?<a href={`tel:${person.phone}`}>{person.phone}</a>:<small>Phone to be announced</small>}</p></div>)}</section>
        <section className="takeover-registration" aria-label="Registration information"><h3>Registration</h3>{event.registrationWhatsapp?<a className="takeover-registration-link" href={event.registrationWhatsapp} target="_blank" rel="noreferrer">Register / enquire on WhatsApp <ArrowUpRight size={18} aria-hidden="true"/></a>:<p>Registration information is coming soon.</p>}</section>
        <dl className="takeover-contact-facts"><div><dt>Contact number</dt><dd>{event.contactPhone?<a href={`tel:${event.contactPhone}`}>{event.contactPhone}</a>:pending}</dd></div><div><dt>WhatsApp</dt><dd>{event.registrationWhatsapp?<a href={event.registrationWhatsapp} target="_blank" rel="noreferrer">Open WhatsApp <ArrowUpRight size={13} aria-hidden="true"/></a>:pending}</dd></div><div><dt>Email</dt><dd>{event.contactEmail?<a href={`mailto:${event.contactEmail}`}>{event.contactEmail}</a>:pending}</dd></div></dl>
      </div>
    </div></div><ArenaOpening sport={sport.id} title={event.title} content={content}/></div>
  </dialog>;
}
