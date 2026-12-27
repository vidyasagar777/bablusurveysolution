const $=id=>document.getElementById(id);
const add=(tag,attrs)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const k in attrs)e.setAttribute(k,attrs[k]);$('map').append(e)};
for(let i=1;i<=14;i++){
  let d='';
  for(let a=0;a<=64;a++){
    const t=a/64*Math.PI*2,r=i*48*(1+.12*Math.sin(3*t+i*.3)+.07*Math.cos(5*t));
    d+=(a?'L':'M')+(900+r*Math.cos(t)).toFixed(1)+' '+(330+r*Math.sin(t)).toFixed(1);
  }
  add('path',{d,class:'contour'});
}
const pts=[[760,170],[1050,220],[1010,500],[820,540],[710,380]];
add('polygon',{points:pts.join(' '),class:'plot'});
pts.forEach(([cx,cy])=>add('circle',{cx,cy,r:8,class:'peg'}));

function convert(){
  const y=Math.max(0,+$('val').value||0)*$('unit').value;
  $('out').replaceChildren(...[['Acres',y/4840],['Guntas',y/121],['Square yards',y],['Square metres',y*.836127]].map(([n,v])=>{
    const box=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');
    dt.textContent=n;dd.textContent=v.toLocaleString('en-IN',{maximumFractionDigits:3});
    box.append(dt,dd);return box;
  }));
}
$('val').addEventListener('input',convert);
$('unit').addEventListener('change',convert);
convert();
$('send').addEventListener('click',()=>{
  const text=`Hello, I am ${$('name').value.trim()||'a new customer'}. I need: ${$('service').value}. ${$('msg').value.trim()}`;
  window.open('https://wa.me/919502248617?text='+encodeURIComponent(text),'_blank','noopener,noreferrer');
});
$('year').textContent=new Date().getFullYear();
