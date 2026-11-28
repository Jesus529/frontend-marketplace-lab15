'use client';
import {useState} from 'react';
import {productImage} from '@/lib/product-images';
import Icon from './Icon';
export default function ProductImage({src,name,className='',priority=false}:{src?:string;name:string;className?:string;priority?:boolean}){
 const [failed,setFailed]=useState(false);const image=productImage(src,name);
 return <div className={`product-visual ${className}`}>{image&&!failed?<img src={image} alt={name} loading={priority?'eager':'lazy'} onError={()=>setFailed(true)}/>:<div className="image-placeholder"><Icon name="box"/><span>Imagen no disponible</span></div>}</div>;
}
