import {chapters} from '../core/dom.js';
export const sourceListings=chapters.flatMap(c=>[...c.querySelectorAll('.listing')]);
export const stockAssets=['1659427921734-d4590f1e099f','1711296168555-ea2526321306','1757924461488-ef9ad0670978','1721989516850-a02c70e2fce3','1666877769199-bd1110d33a25','1772001936267-b6058748eff4','1770065805058-3bfed55e23ee','1760624492565-18a9a79074af','1603901622056-0a5bee231395','1608303588026-884930af2559'];

const categoryArt=["development","construction","furniture","interior","materials","architecture-tools"];
sourceListings.forEach((listing,i)=>{const img=new Image();img.src=`assets/${categoryArt[Math.floor(i/2)]}.webp`;img.alt="Illustrative category artwork";img.width=480;img.height=466;listing.querySelector(".art").replaceChildren(img)});
