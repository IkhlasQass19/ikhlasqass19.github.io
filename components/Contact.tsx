'use client';

import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { Mark, SocialLinks } from './SiteShell';

const address='ikhlasqassimi19@gmail.com';
const endpoint=process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || '';
export default function Contact() {
  const [copied,setCopied]=useState(false);
  const [result,setResult]=useState('');
  const [retry,setRetry]=useState('');
  const [sending,setSending]=useState(false);
  const copy=async()=>{
    try{
      if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(address);
      else {
        const field=document.createElement('textarea');field.value=address;field.style.position='fixed';field.style.opacity='0';
        document.body.append(field);const focused=document.activeElement as HTMLElement|null;
        field.select();const success=document.execCommand('copy');field.remove();focused?.focus();if(!success)throw new Error();
      }
      setCopied(true);window.setTimeout(()=>setCopied(false),2300);
    }catch{setResult('You can select and copy the email address above.');}
  };
  async function submit(e:React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form=e.currentTarget,values=new FormData(form);
    const name=String(values.get('name')??'').trim(),email=String(values.get('email')??'').trim(),message=String(values.get('message')??'').trim();
    if(!name || !message){setResult('Please enter your name and a message.');return;}
    const link='mailto:'+address+'?subject='+encodeURIComponent('Portfolio enquiry from '+name)+'&body='+encodeURIComponent(message+'\n\n'+name+'\n'+email);
    setRetry('');setResult('');
    if(!endpoint){setRetry(link);setResult('Your draft is ready. Send it from your email app.');window.location.href=link;return;}
    setSending(true);
    try{
      const response=await fetch(endpoint,{method:'POST',headers:{'Accept':'application/json','Content-Type':'application/json'},body:JSON.stringify({name,email,message})});
      if(!response.ok)throw new Error();
      setResult('Your message has been sent. Thank you.');form.reset();
    }catch{setResult('The contact service is unavailable. You can send this message from your email app.');setRetry(link);}
    finally{setSending(false);}
  }
  return <section id="contact" aria-labelledby="contact-title" className="contact-section">
      <div className="wrap contact-grid">
        <div className="contact-copy"><p className="section-kicker"><span/>Contact</p>
          <h2 id="contact-title">Let’s build something <em>extraordinary.</em></h2>
          <div className="email-line"><a href={'mailto:'+address}>{address}</a><button aria-label="Copy email address" title="Copy email address" onClick={copy}>{copied?<Check size={17}/>:<Copy size={16}/>}</button><span role="status" className="copy-note">{copied?'Copied':''}</span></div>
          <div className="contact-links"><SocialLinks/><a className="cv-link" href="/ikhlas-qassimi-resume.pdf" download="Ikhlas-Qassimi-Resume.pdf"><Download size={15}/>Résumé</a></div>
        </div>
        <form onSubmit={submit} className="contact-form">
          <div className="form-row"><label>Your name<input required name="name" autoComplete="name" maxLength={90}/></label><label>Email address<input type="email" required name="email" autoComplete="email" maxLength={254}/></label></div>
          <label>Message<textarea required name="message" rows={4} maxLength={2000}/></label>
          <div className="form-bottom"><span>{endpoint?'Send a message to Ikhlas.':'Send via your email app.'}</span><button type="submit" className="btn btn-primary" disabled={sending}>{sending?'Sending…':endpoint?'Send message':'Open email draft'} <ArrowUpRight size={17}/></button></div>
          <p role="status" className="form-status">{result}{retry&&<> <a href={retry}>Open draft</a></>}</p>
        </form>
      </div>
    </section>;
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="wrap footer-inner"><a className="brand" href="#top"><Mark/><span>Ikhlas Qassimi</span></a><a className="back-top" href="#top">Back to top <ArrowUp size={15}/></a></div></footer>;
}
