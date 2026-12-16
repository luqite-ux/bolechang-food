"use client";
import React, {useEffect} from "react";
export default function MotionComponent({className = ""}: {className?: string}) {
 useEffect(() => { const src="/anli-motion/original-why-us-bento/component.js"; if (!document.querySelector('script[data-anli-motion="original-why-us-bento"]')) { const script=document.createElement('script'); script.src=src; script.dataset.anliMotion="original-why-us-bento"; document.head.appendChild(script); } }, []);
 return React.createElement("original-why-us-bento", {...{"eyebrow":"NATURE / FILM","title":"Why Us Bento","description":"真实视频与静态封面同包交付。点击暂停，再播放，观察背景影像。","cta":"探索更多","href":"#contact","accent":"#e3f09f","duration":"14","image":"","video":"","items":"[]"}, className});
}
