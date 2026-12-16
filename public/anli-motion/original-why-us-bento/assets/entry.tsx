import React from 'react';
import {createRoot, type Root} from 'react-dom/client';
import {MotionConfig} from 'framer-motion';
import {WhyUsBento} from './src/why-us-bento';
import styles from './compiled.css';
class WhyUsElement extends HTMLElement {
 root?:Root;
 connectedCallback(){
  if(this.root)return;
  const shadow=this.shadowRoot||this.attachShadow({mode:'open'});
  const style=document.createElement('style');style.textContent=styles+'\n:host{display:block;color:#172321;font-family:Arial,sans-serif}section{box-sizing:border-box} .sample-wrap{padding:24px;background:#f5f5f3} @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}';shadow.append(style);
  const mount=document.createElement('section');mount.className='sample-wrap';shadow.append(mount);this.root=createRoot(mount);this.root.render(<MotionConfig reducedMotion="user"><WhyUsBento/></MotionConfig>);
 }
 disconnectedCallback(){this.root?.unmount();this.root=undefined;this.shadowRoot?.replaceChildren();}
}
if(!customElements.get('original-why-us-bento'))customElements.define('original-why-us-bento',WhyUsElement);
