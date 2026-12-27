(()=>{
"use strict";
const root=document.getElementById("ng-booking");
if(!root)return;
const C=window.NAV_CONFIG,P=window.NAV_PRICING,O=window.NAV_OLA;
const testMode=new URLSearchParams(location.search).get("booking-test")==="1" || root.dataset.preview==="true";
/* WEBSITE_REQUESTS_V1 — direct requests, independent of app backend; WHATSAPP_SHEETS_V1 */
const R=window.NAV_REQUESTS,requestEndpoint=(root.dataset.requestEndpoint||"").trim();
const directEnabled=R.endpointOK(requestEndpoint);
let pendingRequest=null,submitting=false,submitted=false;
const configuredKey=(root.dataset.mapKey||"").trim();
let manualQuote=false;
if(configuredKey)O.connect(configuredKey);
root.removeAttribute("data-map-key");
const $=id=>document.getElementById("ngb-"+id), all=s=>[...root.querySelectorAll(s)];
const show=(id,visible)=>{$(id).hidden=!visible};
const money=num=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2,minimumFractionDigits:0}).format(num);
const modeName={airport:"Airport transfer",hourly:"Hourly rental",intercity:"Intercity ride"};
let city="blr",mode="airport",direction="to",loc={pickup:null,drop:null},trip=null,selected=null,map=null,mapMode=null,pin=null,busy=false,connectionGeneration=0;
const queries={pickup:{timer:null,abort:null,seq:0},drop:{timer:null,abort:null,seq:0}};
function el(tag,className,text){const node=document.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=text;return node}
function options(e,items,placeholder){e.replaceChildren();if(placeholder){const o=el("option","",placeholder);o.value="";o.disabled=true;o.selected=true;e.append(o)}for(const [value,label] of items){const o=el("option","",label);o.value=value;e.append(o)}}
function error(id,msg){$(id).textContent=msg||"";show(id,Boolean(msg))}
function changePage(id){
 for(const s of ["results","receipt"]){const d=$(s);if(d.open&&s!==id)d.close();}
 if(id!=="start"&&!$(id).open){$(id).showModal();$(id).scrollTop=0;}
}
function setBusy(v){busy=v;all("#ngb-booking-form input, #ngb-booking-form select, #ngb-booking-form textarea, #ngb-booking-form button, .tab").forEach(e=>e.disabled=v);$("continue").firstChild.textContent=v?"Calculating… ":mode==="intercity"?"Request a quote ":"See prices ";if(!v)updateForm();}
function terminal(side){const t=C.cities[city].terminals.find(t=>t.id===$(side+"-terminal").value);return t?{...t,address:C.cities[city].airport+" · "+t.name}:null}
function endpoint(side){return mode==="airport"&&((side==="pickup"&&direction==="from")||(side==="drop"&&direction==="to"))?terminal(side):loc[side]||((!O.connected||manualQuote)&&$(side+"-text").value.trim()?{address:$(side+"-text").value.trim()}:null)}
function closeSuggestions(side){show(side+"-suggestions",false);$(side+"-text").setAttribute("aria-expanded","false");}
function cancelSearch(side){const q=queries[side];clearTimeout(q.timer);q.abort?.abort();q.seq++;closeSuggestions(side)}
function clearLocation(side){cancelSearch(side);loc[side]=null;$(side+"-text").value=""}
function clearAll(){manualQuote=false;clearLocation("pickup");clearLocation("drop");error("form-error","");show("manual-quote",false)}
function updateForm(){
 const airport=mode==="airport";
 show("direction-row",airport);show("drop-row",mode!=="hourly");show("airport-fields",true);show("hourly-fields",mode==="hourly");show("hyd-pickup",airport&&city==="hyd"&&direction==="from");
 for(const side of ["pickup","drop"]){
  const atAirport=airport&&((side==="pickup"&&direction==="from")||(side==="drop"&&direction==="to"));
  show(side+"-terminal",atAirport);show(side+"-search",!atAirport);
  const field=$(side+"-text");field.required=!atAirport&&(side==="pickup"||mode!=="hourly");
  $(side+"-terminal").required=atAirport;
  $(side+"-label").textContent=(side==="pickup"?"Pickup":"Drop")+(atAirport?" terminal":" location");
  $(side+"-label").htmlFor="ngb-"+(atAirport?side+"-terminal":side+"-text");
  if(atAirport)cancelSearch(side);
 }
 all(".tab").forEach(b=>{const on=b.dataset.mode===mode;b.classList.toggle("active",on);b.setAttribute("aria-selected",String(on));});
 all("[data-direction]").forEach(b=>{const active=b.dataset.direction===direction;b.classList.toggle("selected",active);b.setAttribute("aria-pressed",String(active));});
 all("[data-pin]").forEach(b=>{b.hidden=!O.connected;b.disabled=!O.connected;b.title=O.connected?"Choose on map":"Address search unavailable";});
 $("continue").firstChild.textContent=mode==="intercity"?"Request a quote ":mode==="airport"&&!O.connected&&!testMode?"Request a quote ":"See prices ";
 $("booking-note").textContent=mode==="airport"&&!O.connected&&!testMode?"Enter your route for a concierge quote.":"Pre-booked rides · No payment required to request";
 show("test-settings",testMode);show("test-controls",testMode&&!O.connected&&airport);$("test-km").disabled=!(testMode&&!O.connected&&airport);
}
function fillTerminals(){const items=C.cities[city].terminals.map(t=>[t.id,t.name+" — "+C.cities[city].airport.match(/\(([^)]+)\)$/)[1]]);for(const side of ["pickup","drop"])options($(side+"-terminal"),items,"Select airport terminal");}
function setCity(v){city=v;clearAll();fillTerminals();$("test-km").value=C.cities[city].sampleKm;updateForm();fillSample()}
options($("city"),Object.entries(C.cities).map(([id,v])=>[id,v.name]));$("city").value=city;
options($("passengers"),Array.from({length:6},(_,i)=>[i+1,i+1+" "+(i===0?"passenger":"passengers")]));$("passengers").value="2";
options($("bags"),Array.from({length:6},(_,i)=>[i,i===0?"No bags":i+" "+(i===1?"bag":"bags")]));$("bags").value="2";
options($("hours"),[4,6,8,10,12].map(h=>[h,h+" hours / "+(h*10)+" km"]) /* NAVIGET_PACKAGES_2026 */);$("hours").value="4";fillTerminals();updateForm();
$("city").addEventListener("change",e=>setCity(e.target.value));
all(".tab").forEach((b,i)=>{b.addEventListener("click",()=>{if(mode===b.dataset.mode)return;mode=b.dataset.mode;clearAll();updateForm();fillSample()});b.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();const tabs=all(".tab"),next=tabs[(i+(e.key==="ArrowRight"?1:-1)+tabs.length)%tabs.length];next.focus();next.click();}})});
all("[data-direction]").forEach(b=>b.addEventListener("click",()=>{if(direction===b.dataset.direction)return;direction=b.dataset.direction;clearAll();updateForm();fillSample()}));
for(const side of ["pickup","drop"]){
 const input=$(side+"-text"),box=$(side+"-suggestions"),q=queries[side];
 input.addEventListener("input",()=>{
  loc[side]=null;manualQuote=false;cancelSearch(side);error("form-error","");show("manual-quote",false);
  if(!O.connected||input.value.trim().length<3)return;
  const seq=q.seq;
  q.timer=setTimeout(async()=>{
   if(seq!==q.seq)return;
   q.abort=new AbortController();
   box.replaceChildren(el("p","","Searching addresses…"));show(side+"-suggestions",true);input.setAttribute("aria-expanded","true");
   try{
    const list=await O.autocomplete(input.value.trim(),C.cities[city],q.abort.signal);
    if(seq!==q.seq)return;
    box.replaceChildren();
    if(!list.length){box.append(el("p","","No matching addresses. Try a landmark or pin on the map."));show("manual-quote",!testMode);return;}
    for(const p of list){const b=el("button");b.type="button";b.setAttribute("role","option");b.append(el("strong","",p.main),el("small","",p.address));b.addEventListener("click",async()=>{cancelSearch(side);const chosenSeq=q.seq;try{const obj=await O.details(p);if(chosenSeq!==q.seq)return;loc[side]=obj;input.value=obj.address;}catch(e){error("form-error",e.message);show("manual-quote",!testMode)}});box.append(b)}
   }catch(e){if(seq!==q.seq||e.name==="AbortError")return;box.replaceChildren(el("p","","Address search unavailable. You can try again or request a concierge quote."));show("manual-quote",!testMode);}
  },300);
 });
 input.addEventListener("keydown",e=>{if(e.key==="ArrowDown"&&!box.hidden){e.preventDefault();box.querySelector("button")?.focus()}else if(e.key==="Escape")closeSuggestions(side)});
 box.addEventListener("keydown",e=>{const buttons=[...box.querySelectorAll("button")];const i=buttons.indexOf(document.activeElement);if(["ArrowDown","ArrowUp"].includes(e.key)){e.preventDefault();buttons[(i+(e.key==="ArrowDown"?1:-1)+buttons.length)%buttons.length]?.focus()}if(e.key==="Escape"){closeSuggestions(side);input.focus()}});
}
document.addEventListener("click",e=>{for(const side of ["pickup","drop"])if(!$(side+"-search").contains(e.target))closeSuggestions(side)});
function updateConnection(live){
 $("connection-status").textContent=live?"· Ola Maps connected":"· Disconnected";
 show("disconnect",live);updateForm();
}
updateConnection(O.connected);fillSample();
$("manual-quote").addEventListener("click",()=>{manualQuote=true;for(const side of ["pickup","drop"])cancelSearch(side);$("booking-form").requestSubmit()});
$("connect").addEventListener("click",async()=>{
 const k=$("api-key").value.trim();if(!k){$("api-status").textContent="Paste your Ola Maps API key.";return;}
 const gen=++connectionGeneration;$("connect").disabled=true;$("api-status").textContent="Checking Ola Maps…";O.connect(k);
 try{await O.autocomplete(C.cities[city].airport,C.cities[city]);if(gen!==connectionGeneration)return;$("api-key").value="";clearAll();trip=null;changePage("start");updateConnection(true);$("api-status").textContent="Connected. Select an address suggestion or choose a map pin. Airport fares now use live road distance.";}
 catch(e){if(gen!==connectionGeneration)return;O.disconnect();updateConnection(false);fillSample();$("api-status").textContent=e.message;}
 finally{$("connect").disabled=false;}
});
$("disconnect").addEventListener("click",()=>{connectionGeneration++;O.disconnect();clearAll();updateConnection(false);trip=null;changePage("start");fillSample();$("api-status").textContent="Disconnected. Test distances are simulated."});
function fillSample(){
 if(O.connected||!testMode)return;const c=C.cities[city];clearAll();
 if(mode==="airport"){const side=direction==="from"?"drop":"pickup";$(side+"-text").value=c.sample;$(direction==="from"?"pickup-terminal":"drop-terminal").value=c.terminals[0].id;}
 else{$("pickup-text").value=c.sample;if(mode==="intercity")$("drop-text").value=city==="blr"?"Mysuru, Karnataka":city==="del"?"Agra, Uttar Pradesh":"Warangal, Telangana";}
 $("test-km").value=c.sampleKm;
}
$("sample").addEventListener("click",fillSample);
$("booking-form").addEventListener("submit",async e=>{
 e.preventDefault();if(busy)return;error("form-error","");
 const pickup=endpoint("pickup"),drop=mode==="hourly"?null:endpoint("drop");
 if(!pickup||mode!=="hourly"&&!drop){error("form-error",O.connected?"Select an address from suggestions or map pins.":"Enter the required locations and select the terminal.");if(O.connected&&!testMode)show("manual-quote",true);return}
 if(O.connected&&!manualQuote&&[pickup,drop].filter(Boolean).some(p=>!Number.isFinite(p.lat)||!Number.isFinite(p.lng))){error("form-error","Select a map suggestion or pin for each location.");return}
 const t={city,mode,direction,pickup,drop,passengers:Number($("passengers").value),bags:Number($("bags").value),hours:Number($("hours").value),instructions:"",pickupType:$("pickup-type").value,live:O.connected&&!manualQuote,mcdNeeded:city==="del"&&direction==="to"?P.delhiEntry(pickup.address):false,route:null};
 if(!Number.isInteger(t.passengers)||t.passengers<1||t.passengers>6||!Number.isInteger(t.bags)||t.bags<0||t.bags>5){error("form-error","Choose 1–6 passengers and 0–5 bags for one vehicle.");return}
 if(mode==="hourly"&&![4,6,8,10,12].includes(t.hours)){error("form-error","Choose a listed rental package.");return}
 if(mode==="airport"){
  if(t.live){setBusy(true);try{t.route=await O.route(pickup,drop);}catch(e){if(testMode){error("form-error",e.message+" No fare was calculated. Please retry.");return}t.live=false;t.route=null;t.routeError=true;}finally{setBusy(false)}}
  else if(testMode){const km=Number($("test-km").value);if(!Number.isFinite(km)||km<=0||km>3000){error("form-error","Enter a positive test distance in the sample distance field.");return}t.route={meters:km*1000,seconds:null,coords:[]};}
 }
 trip=t;renderResults();changePage("results");
});
function stop(label,address,cls){const row=el("div","stop");row.append(el("i",cls));const txt=el("div");txt.append(el("small","",label),el("div","",address));row.append(txt);return row}
function fare(id){if(trip.mode==="airport")return trip.route?P.airportPrice(C,trip.city,id,trip.route.meters,trip.direction,{mcdNeeded:trip.mcdNeeded,pickupType:trip.pickupType}):null;if(trip.mode==="hourly")return P.rentalPrice(C,trip.city,id,trip.hours);return null}
function renderResults(){
 $("results-title").textContent=trip.mode==="intercity"?"Request an intercity quote":"Choose your ride";
 $("results-subtitle").textContent=trip.mode==="intercity"?"Tell us your travel plans. Our team will share a quote on WhatsApp.":"Select a vehicle for your trip.";
 $("result-city").textContent=C.cities[trip.city].name;
 $("trip-stops").replaceChildren(stop("Pickup",trip.pickup.address,"dot-icon"));
 if(trip.drop)$("trip-stops").append(stop("Drop",trip.drop.address,"square-icon"));
 $("trip-meta").textContent=modeName[trip.mode]+(trip.mode==="hourly"?" · "+trip.hours+" hr / "+(trip.hours*10)+" km":"")+" · "+trip.passengers+" passenger(s) · "+trip.bags+" bag(s)";
 if(trip.route){const time=trip.route.seconds?" · "+Math.max(1,Math.round(trip.route.seconds/60))+" min estimated":"";$("distance-source").textContent=(trip.route.meters/1000).toFixed(1)+" km · "+(trip.live?"Ola Maps road distance":"Test distance (simulated)")+time;show("distance-source",true)}
 else show("distance-source",false);
 show("route-map",trip.live&&Boolean(trip.pickup));
 show("mcd-control",Boolean(trip.route)&&trip.city==="del"&&trip.mode==="airport"&&trip.direction==="to"&&P.delhiEntry(trip.pickup.address)===null);
 $("mcd-needed").value=trip.mcdNeeded===null?"":trip.mcdNeeded?"1":"0";
 $("trip-note").textContent=trip.mode==="hourly"?"Tolls and parking charged as per actuals. Vehicle and luggage fit subject to confirmation.":trip.mode==="airport"?(!trip.route?"Live road distance is unavailable; our concierge will confirm this fare.":"Vehicle and luggage capacity, availability, and any applicable tolls or parking are confirmed by our team.") :"No fare is calculated for intercity rides.";
 const box=$("vehicles");box.replaceChildren();
 if(trip.mode==="intercity"){
  const panel=el("div","quote-panel");panel.append(el("h2","","Your quote, on request."),el("p","","Share your travel details with our concierge. We’ll get back to you on WhatsApp with a personalised quote."));const b=el("button","primary","Request quote");b.type="button";b.addEventListener("click",()=>checkout(null));panel.append(b);box.append(panel);return;
 }
 const ids=Object.keys(trip.mode==="airport"?C.airportRates[trip.city]:C.rentalRates[trip.city]);
 const choices=ids.map(id=>({id,c:C.cars[id],f:fare(id)})).sort((a,b)=>(a.f?.amount??Infinity)-(b.f?.amount??Infinity));
 for(const {id,c,f} of choices){
  const row=el("article","vehicle"),pic=el("div","vehicle-image");
  if(c.image){const img=el("img");img.src=c.image.startsWith("data:")?c.image:C.assetBase+c.image;img.alt=c.name;img.loading="lazy";pic.append(img)}else{pic.classList.add("empty");pic.textContent=c.kind;}
  const desc=el("div");desc.append(el("h3","",c.name),el("p","",c.kind));
  desc.append(el("span","seat-meta","Up to "+c.seats+" guests · capacity indicative"));
  if(trip.mode==="hourly"&&f){desc.append(el("p","",money(f.rate.hour)+"/hr · "+f.included+" km included"),el("p","",money(f.rate.km)+"/extra km · "+money(f.rate.hour)+"/extra hour"))}
  if(trip.passengers>c.seats)desc.append(el("p","","Ask about a larger vehicle"));
  const info=el("div");if(f?.regular)info.append(el("div","old",money(f.regular)));
  const price=el("div","price"+(f?"":" quote"),f?money(f.amount):"Quote on request");info.append(price);
  if(f){const notes=trip.mode==="hourly"?"Rental estimate":f.complete?"Estimated fare":"Plus pending "+f.pending.join(", ");info.append(el("small","",notes));}
  const b=el("button","book",f?"Select":"Request quote");b.type="button";b.disabled=trip.passengers>c.seats;b.addEventListener("click",()=>checkout(id));info.append(b);row.append(pic,desc,info);box.append(row);
 }
 if(trip.passengers>Math.max(...choices.map(x=>x.c.seats))){const p=el("div","quote-panel");p.append(el("h2","","Need more seats?"),el("p","","Request a vehicle configuration for your group."));const b=el("button","primary","Request quote");b.type="button";b.addEventListener("click",()=>checkout(null));p.append(b);box.append(p)}
}
$("mcd-needed").addEventListener("change",e=>{trip.mcdNeeded=e.target.value===""?null:e.target.value==="1";renderResults()});
$("back-form").addEventListener("click",()=>changePage("start"));
$("close-results").addEventListener("click",()=>changePage("start"));
function istDate(offset=0){const now=new Date(Date.now()+offset*86400000);return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).format(now);}
function checkout(id){
 selected=id;const f=id?fare(id):null;
 $("checkout-title").textContent=trip.mode==="intercity"||!f?"Request a quote":"Complete your request";
 $("checkout-car").textContent=(id?C.cars[id].name:modeName[trip.mode])+" · "+C.cities[trip.city].name;
 $("checkout-form").reset();$("ride-date").min=istDate();$("ride-date").value="";$("ride-time").value="";show("flight-row",trip.mode==="airport"&&trip.direction==="from");error("checkout-error","");recalc();$("checkout").showModal();
}
function addons(){return Number($("placard").checked)*C.addOns.placard+Number($("flowers").checked)*C.addOns.flowers}
function recalc(){
 const f=selected?fare(selected):null,extras=addons();
 $("total-label").textContent=f?"Estimated fare":"Fare on request";
 $("checkout-total").textContent=f?money(f.amount+extras):"Quote on request";
 $("total-note").textContent=f?(!f.complete?"Plus "+f.pending.join(", ")+".":trip.mode==="hourly"?"Tolls and parking as per actuals.": "Subject to availability."):(extras?"Selected add-ons: "+money(extras):"Our team will confirm your fare.");
}
$("placard").addEventListener("change",recalc);$("flowers").addEventListener("change",recalc);
$("close-checkout").addEventListener("click",()=>$("checkout").close());
$("checkout-form").addEventListener("submit",e=>{
 e.preventDefault();const name=$("guest-name").value.trim(),phone=$("guest-phone").value.trim(),date=$("ride-date").value,time=$("ride-time").value;
 const clean=phone.replace(/[\s()-]/g,"");
 if(!name||!/^\+?\d{10,15}$/.test(clean)){error("checkout-error","Enter your name and a valid 10–15 digit phone number.");return}
 if(!date||!time||new Date(date+"T"+time+":00+05:30")<=new Date()){error("checkout-error","Select a future pickup date and time (IST).");return}
 trip.instructions=$("instructions").value.trim();
 const f=selected?fare(selected):null,extras=addons(),lines=[testMode?"NAVIGET · TEST RIDE REQUEST":"NAVIGET · RIDE REQUEST",modeName[trip.mode]+" · "+C.cities[trip.city].name,"","Guest: "+name,"WhatsApp: "+phone,"Pickup: "+trip.pickup.address];
 if(trip.drop)lines.push("Drop: "+trip.drop.address);
 if(trip.route)lines.push("Distance: "+(trip.route.meters/1000).toFixed(1)+" km ("+(trip.live?"Ola Maps":"simulated test distance")+")");
 lines.push("Pickup date: "+date,"Pickup time: "+time+" IST");
 lines.push("Passengers: "+trip.passengers,"Bags: "+trip.bags);
 if(trip.mode==="airport"){if(trip.direction==="from"&&$("flight").value.trim())lines.push("Flight: "+$("flight").value.trim())}
 if(trip.mode==="hourly")lines.push("Rental package: "+trip.hours+" hr / "+(trip.hours*10)+" km included");
 if(selected)lines.push("Vehicle: "+C.cars[selected].name);
 if($("placard").checked)lines.push("Placard pickup: ₹400");
 if($("flowers").checked)lines.push("Meet & greet with flowers: ₹500");
 if(trip.instructions)lines.push("Special requirements: "+trip.instructions);
 if(f){lines.push("Estimated fare including selected add-ons: "+money(f.amount+extras));if(!f.complete)lines.push("Pending: "+f.pending.join(", "));if(trip.mode==="hourly")lines.push("Tolls and parking as per actuals. Extra hour "+money(f.rate.hour)+" with 10 km, extra km "+money(f.rate.km)+".");}else{lines.push("Fare: Quote on request");if(extras)lines.push("Selected add-ons: "+money(extras));}
 const coords=p=>p&&Number.isFinite(p.lat)&&Number.isFinite(p.lng)?{lat:p.lat,lng:p.lng}:null;
 pendingRequest={id:R.createId(),consent:true,test:testMode,name,phone:clean,city:trip.city,mode:trip.mode,direction:trip.direction,pickup:trip.pickup.address,drop:trip.drop?.address||"",pickupCoords:coords(trip.pickup),dropCoords:coords(trip.drop),date,time,km:trip.route&&trip.live?Number((trip.route.meters/1000).toFixed(3)):null,passengers:trip.passengers,bags:trip.bags,hours:trip.hours,flight:$("flight").value.trim(),vehicle:selected||"",pickupType:trip.pickupType,mcd:trip.mcdNeeded,placard:$("placard").checked,flowers:$("flowers").checked,estimate:f?Number((f.amount+extras).toFixed(2)):null,pending:f&&!f.complete?f.pending.join(", "):trip.mode==="hourly"?"Tolls and parking as per actuals.":"",instructions:trip.instructions};
 submitted=false;submitting=false;$("submit-request").disabled=false;$("new-ride").disabled=false;
 $("receipt-title").textContent="Review your ride request";$("submit-request").textContent=testMode?"Simulate request":"Save & continue →";
 $("submit-status").textContent="";show("submit-status",false);
 const message=lines.join("\n")+"\nReference: "+pendingRequest.id;
 $("request-preview").textContent=message;
 $("receipt-message").textContent=testMode?"Test mode. You can simulate submission without sending anything.":directEnabled?"Check your details. Save your ride request, then continue on WhatsApp to speak to our team.":"Check your trip details, then open WhatsApp to send your ride request to our concierge.";
 $("receipt-note").textContent=testMode?"Test mode only. No booking or payment is created.":"Your ride is confirmed only by our operations team. No payment is taken on this website.";
 $("send-whatsapp").href=testMode?"https://wa.me/917259738809":"https://wa.me/917259738809?text="+encodeURIComponent(message);
 show("submit-request",testMode||directEnabled);show("send-whatsapp",!testMode&&!directEnabled);$("checkout").close();changePage("receipt");
});
$("submit-request").addEventListener("click",async()=>{
 if(!pendingRequest||submitting||submitted)return;
 submitting=true;$("submit-request").disabled=true;$("new-ride").disabled=true;
 $("submit-request").textContent="Submitting…";show("submit-status",true);$("submit-status").textContent="Please wait while we save your request.";
 try{
  if(!testMode)await R.submit(requestEndpoint,pendingRequest);
  submitted=true;show("submit-request",false);show("send-whatsapp",!testMode);show("submit-status",false);
  $("receipt-title").textContent=testMode?"Test request simulated":"Ride request received";
  $("receipt-message").textContent=testMode?"No request was saved or sent.":"Your request is saved. Continue on WhatsApp to send the trip details to our team. If you prefer, our team can contact you using the phone number provided.";
  $("receipt-note").textContent=(testMode?"Simulation only. ":"Reference: "+pendingRequest.id+". ")+"This is not a confirmed booking. No payment has been taken. Opening WhatsApp does not send the message automatically.";
 }catch(e){
  $("submit-status").textContent=e.message||"Could not verify receipt. Please retry.";
  $("submit-request").textContent="Retry saving →";$("submit-request").disabled=false;show("send-whatsapp",!testMode);
 }finally{submitting=false;$("new-ride").disabled=false;}
});
$("receipt").addEventListener("cancel",e=>{if(submitting)e.preventDefault()});
$("copy-request").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("request-preview").textContent);$("copy-request").textContent="Copied ✓";setTimeout(()=>$("copy-request").textContent="Copy request",1800)}catch{$("copy-request").textContent="Select and copy the request above"}});
$("new-ride").addEventListener("click",()=>{if(submitting)return;pendingRequest=null;submitted=false;clearAll();$("instructions").value="";trip=null;selected=null;changePage("start");fillSample()});
function mapPoint(name,point,color){return {type:"Feature",geometry:{type:"Point",coordinates:[point.lng,point.lat]},properties:{name,color}}}
function draw(map,points,route=[]){
 const data={type:"FeatureCollection",features:points};
 if(map.getSource("nav-pins"))map.getSource("nav-pins").setData(data);
 else{map.addSource("nav-pins",{type:"geojson",data});map.addLayer({id:"nav-pins-layer",type:"circle",source:"nav-pins",paint:{"circle-radius":7,"circle-color":["get","color"],"circle-stroke-color":"#fff","circle-stroke-width":2}});}
 if(route.length>1){const line={type:"Feature",geometry:{type:"LineString",coordinates:route},properties:{}};if(!map.getSource("nav-route")){map.addSource("nav-route",{type:"geojson",data:line});map.addLayer({id:"nav-route-layer",type:"line",source:"nav-route",layout:{"line-join":"round","line-cap":"round"},paint:{"line-color":"#171717","line-width":4}},"nav-pins-layer");}}
}
let mapGen=0;
async function openMap(which){
 if(!O.connected)return;
 mapMode=which;pin=null;const gen=++mapGen;
 $("map-title").textContent=which==="route"?"Your trip map":"Choose "+which+" location";
 $("map-hint").textContent=which==="route"?"Selected locations and available Ola Maps route.":"Tap the map to choose a precise location.";
 $("map-status").textContent="Loading Ola Maps…";show("confirm-pin",false);$("map-dialog").showModal();
 const p=which==="route"?trip.pickup:loc[which];
 try{
  map=await O.loadMap($("ola-map"),p&&Number.isFinite(p.lat)?[p.lng,p.lat]:C.cities[city].center);
  if(gen!==mapGen){map?.remove?.();map=null;return;}
  const onLoad=()=>{
   if(gen!==mapGen)return;
   try{
    $("map-status").textContent=which==="route"?"":"Tap a location to drop a pin.";
    if(which==="route"){
     const features=[mapPoint("Pickup",trip.pickup,"#171717")];if(trip.drop)features.push(mapPoint("Drop",trip.drop,"#3478f6"));
     draw(map,features,trip.route?.coords||[]);
     const allPoints=trip.route?.coords?.length?trip.route.coords:features.map(f=>f.geometry.coordinates);
     if(allPoints.length>1)map.fitBounds([[Math.min(...allPoints.map(c=>c[0])),Math.min(...allPoints.map(c=>c[1]))],[Math.max(...allPoints.map(c=>c[0])),Math.max(...allPoints.map(c=>c[1]))]],{padding:55,maxZoom:15});
     if(!trip.route?.coords?.length)$("map-status").textContent="Location markers shown. Route geometry is unavailable.";
    }else{if(p&&Number.isFinite(p.lat))draw(map,[mapPoint(which,p,"#171717")]);map.on("click",async e=>{
     if(gen!==mapGen)return;const {lat,lng}=e.lngLat;const chosen={lat,lng,address:"Map pin ("+lat.toFixed(5)+", "+lng.toFixed(5)+")"};pin=chosen;draw(map,[mapPoint(which,pin,"#171717")]);$("map-status").textContent="Finding address…";show("confirm-pin",true);
     const address=await O.reverse(lat,lng);if(pin===chosen&&gen===mapGen){if(address)pin.address=address;$("map-status").textContent=pin.address;}
    });}
   }catch(e){$("map-status").textContent="Map loaded, but location display is unavailable. Use address search instead."}
  };
  if(map.loaded?.())onLoad();else map.once("load",onLoad);
  map.on?.("error",()=>{if(gen===mapGen&&$("map-status").textContent==="Loading Ola Maps…")$("map-status").textContent="Map tiles could not load. Check Ola Maps permissions. Address search remains available.";});
 }catch(e){if(gen===mapGen)$("map-status").textContent=e.message+" You can still use address search.";}
}
all("[data-pin]").forEach(b=>b.addEventListener("click",()=>openMap(b.dataset.pin)));
$("route-map").addEventListener("click",()=>openMap("route"));
$("close-map").addEventListener("click",()=>$("map-dialog").close());
$("map-dialog").addEventListener("close",()=>{mapGen++;map?.remove?.();map=null;$("ola-map").replaceChildren()});
$("confirm-pin").addEventListener("click",()=>{if(!pin||mapMode==="route")return;cancelSearch(mapMode);loc[mapMode]=pin;$(mapMode+"-text").value=pin.address;error("form-error","");$("map-dialog").close()});
})();
