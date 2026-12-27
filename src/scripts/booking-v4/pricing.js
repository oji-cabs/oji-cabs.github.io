(function(root){
"use strict";
function delhiEntry(address=""){
 const a=address.toLowerCase();
 if(/\b(gurugram|gurgaon|noida|faridabad|sonipat|sonepat|ghaziabad|bahadurgarh|greater noida|manesar|haryana|uttar pradesh)\b/.test(a))return true;
 if(/\bdelhi ncr\b/.test(a)&&!/\bnew delhi\b/.test(a))return null;
 if(/\b(new delhi|delhi)\b/.test(a))return false;
 return null;
}
function airportPrice(config,city,id,meters,direction,options={}){
 const rate=config.airportRates[city]?.[id];
 if(!rate||!Number.isFinite(meters)||meters<0)return null;
 const [base,km,perKm]=rate, extra=Math.max(meters/1000-km,0)*perKm;
 let airport=0,mcd=0,pending=[];
 if(city==="del"){
  const fees=config.airportFees.del;
  airport=direction==="from"?fees.pickup:fees.drop;
  if(direction==="to"){
   if(options.mcdNeeded===null||options.mcdNeeded===undefined)pending.push("MCD applicability");
   else if(options.mcdNeeded){if(fees.mcd===null)pending.push("MCD charge");else mcd=fees.mcd;}
  }
 }else if(city==="hyd"){
  const fees=config.airportFees.hyd;
  airport=direction==="from"?(options.pickupType==="normal"?fees.pickup:fees.arrivals):fees.drop;
 }
 const num=base+extra+airport+mcd;
 return {amount:city==="del"?Math.ceil(num):Math.round((num+Number.EPSILON)*100)/100,base,extra,airport,mcd,pending,complete:!pending.length};
}
function rentalPrice(config,city,id,hours){
 const rate=config.rentalRates[city]?.[id];
 if(!rate||![4,6,8,10,12].includes(hours))return null;
 return {amount:rate.hour*hours,regular:rate.regular?rate.regular*hours:null,rate, included:rate.includedPerHour*hours,complete:true,pending:[]};
}
function rentalUsage(rate,hours,actualHours,actualKm){
 if(!rate||[hours,actualHours,actualKm].some(x=>!Number.isFinite(x)||x<0))return null;
 const billedHours=Math.max(hours,Math.ceil(actualHours));
 return billedHours*rate.hour+Math.max(0,actualKm-billedHours*rate.includedPerHour)*rate.km;
}
const api={delhiEntry,airportPrice,rentalPrice,rentalUsage};root.NAV_PRICING=api;
})(globalThis);
