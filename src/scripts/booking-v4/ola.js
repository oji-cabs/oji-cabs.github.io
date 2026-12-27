(function(){
"use strict";
const BASE="https://api.olamaps.io";
let key="",session="";
const uuid=()=>globalThis.crypto?.randomUUID?.()||String(Date.now())+"-"+Math.random().toString(36).slice(2);
async function request(path,params,method="GET",signal){
 if(!key)throw new Error("Connect Ola Maps first.");
 const url=new URL(BASE+path);Object.entries({...params,api_key:key}).forEach(([k,v])=>url.searchParams.set(k,String(v)));
 let res;
 try{res=await fetch(url,{method,signal,headers:{Accept:"application/json"}})}catch(e){if(e.name==="AbortError")throw e;throw new Error("Could not connect to Ola Maps. Check network and your key restrictions.");}
 if(!res.ok)throw new Error("Ola Maps returned "+res.status+". Check your API access or try again.");
 return res.json();
}
const point=p=>{const q=p?.geometry?.location||p?.location;return q&&Number.isFinite(Number(q.lat))&&Number.isFinite(Number(q.lng))?{lat:Number(q.lat),lng:Number(q.lng)}:null};
async function autocomplete(input,city,signal){
 if(!session)session=uuid();
 const data=await request("/places/v1/autocomplete",{input,location:city.center.slice().reverse().join(","),sessiontoken:session}, "GET",signal);
 if(!Array.isArray(data.predictions))throw new Error("No valid suggestions returned.");
 return data.predictions.filter(p=>p.description).slice(0,7).map(p=>({address:p.description,main:p.structured_formatting?.main_text||p.description,id:p.place_id,...point(p)}));
}
async function details(p){
 if(Number.isFinite(p.lat)&&Number.isFinite(p.lng))return p;
 const data=await request("/places/v1/details",{place_id:p.id,sessiontoken:session});
 const loc=point(data.result||data);if(!loc)throw new Error("This address has no map coordinates. Try another address.");return {...p,...loc};
}
function decode(s){let index=0,lat=0,lng=0,coords=[];while(index<s.length){const vals=[];for(let i=0;i<2;i++){let n=0,shift=0,b;do{if(index>=s.length)return [];b=s.charCodeAt(index++)-63;n|=(b&31)<<shift;shift+=5;}while(b>=32);vals.push(n&1?~(n>>1):n>>1);}lat+=vals[0];lng+=vals[1];coords.push([lng/1e5,lat/1e5]);}return coords;}
const val=x=>typeof x==="object"&&x?Number(x.value):Number(x);
async function route(a,b){
 const d=await request("/routing/v1/directions",{origin:a.lat+","+a.lng,destination:b.lat+","+b.lng,mode:"driving"},"POST");
 const r=d.routes?.[0];if(!r)throw new Error("No driving route found for these locations.");
 const legs=r.legs||[];
 const meters=legs.length?legs.reduce((sum,l)=>sum+val(l.distance),0):val(r.distance);
 const seconds=legs.length?legs.reduce((sum,l)=>sum+val(l.duration),0):val(r.duration);
 if(!Number.isFinite(meters)||meters<=0)throw new Error("Ola Maps did not return a usable road distance.");
 const poly=r.overview_polyline?.points||r.overview_polyline||r.polyline?.points||r.polyline;
 const coords=typeof poly==="string"?decode(poly):[];
 return {meters,seconds:Number.isFinite(seconds)?seconds:null,coords};
}
async function reverse(lat,lng){
 try{const d=await request("/places/v1/reverse-geocode",{latlng:lat+","+lng});return d.results?.[0]?.formatted_address||d.results?.[0]?.description||null;}catch{return null;}
}
let sdk;
async function loadMap(container,center){
 if(!key)throw new Error("Connect Ola Maps to use the map.");
 if(!sdk)sdk=new Promise((resolve,reject)=>{const script=document.createElement("script");script.src="https://www.unpkg.com/olamaps-web-sdk@latest/dist/olamaps-web-sdk.umd.js";script.onload=resolve;script.onerror=()=>reject(new Error("Map display could not load."));document.head.append(script);});
 try{await sdk}catch(e){sdk=null;throw e}
 const C=window.OlaMaps?.OlaMaps||window.OlaMaps?.default||window.OlaMaps;
 if(typeof C!=="function")throw new Error("Map SDK is unavailable.");
 const ola=new C({apiKey:key});return await ola.init({style:"https://api.olamaps.io/tiles/vector/v1/styles/default-light-standard/style.json",container:container.id,center,zoom:11});
}
window.NAV_OLA={connect(k){key=k.trim();session="";},disconnect(){key="";session="";},get connected(){return Boolean(key)},autocomplete,details,route,reverse,loadMap};
})();
