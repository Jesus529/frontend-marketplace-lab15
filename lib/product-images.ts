export function productImage(src:string|undefined,name:string){
 if(src&&!src.includes('images.unsplash.com'))return src;
 const n=name.toLowerCase();
 const file=n.includes('lenovo')?'lenovo.jpg':n.includes('m280')?'logitech.png':n.includes('samsung')?'samsung.jpg':n.includes('redragon')?'redragon.png':n.includes('sony')?'sony.png':n.includes('asus')?'asus.jpg':null;
 return file?`/images/products/${file}`:src;
}
