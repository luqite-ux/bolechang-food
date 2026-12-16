import React from 'react';
export default function PortableImage({fill,sizes: _sizes,...props}:React.ImgHTMLAttributes<HTMLImageElement>&{fill?:boolean}){
 void _sizes;
 return <img {...props} alt={props.alt||''} style={{...props.style,...(fill?{position:'absolute',inset:0,width:'100%',height:'100%'}:{})}}/>;
}
