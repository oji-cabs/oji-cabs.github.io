/* Direct website ride requests. No Telegram or private credentials in the client. */
(()=>{
 "use strict";
 const endpointOK=url=>/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url);
 const createId=()=>globalThis.crypto?.randomUUID?.() || "nav-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2)+"-"+Math.random().toString(36).slice(2);
 const validOrigin=o=>o==="https://script.google.com"||/^https:\/\/(?:[a-z0-9-]+\.)?googleusercontent\.com$/.test(o);
 function submit(url,payload){
  if(!endpointOK(url))return Promise.reject(Error("The online request service is not configured."));
  return new Promise((resolve,reject)=>{
   const nonce=createId(),frame=document.createElement("iframe"),form=document.createElement("form");
   frame.name="naviget-request-"+nonce;frame.hidden=true;frame.title="Ride request response";
   form.hidden=true;form.method="POST";form.action=url;form.target=frame.name;form.acceptCharset="UTF-8";
   for(const [name,value] of Object.entries({payload:JSON.stringify(payload),nonce,origin:location.origin})){const field=document.createElement("input");field.type="hidden";field.name=name;field.value=value;form.append(field);}
   let timeout;
   const cleanup=()=>{clearTimeout(timeout);window.removeEventListener("message",receive);form.remove();frame.remove();};
   const receive=e=>{const v=e.data;if(!validOrigin(e.origin)||!v||v.type!=="naviget-request"||v.nonce!==nonce||v.id!==payload.id)return;cleanup();v.ok===true?resolve(v):reject(Error(typeof v.error==="string"?v.error:"Could not confirm your request."));};
   window.addEventListener("message",receive);
   timeout=setTimeout(()=>{cleanup();reject(Error("We could not verify receipt. Retry this same request or use WhatsApp; please mention the request reference."));},45000);
   try{document.body.append(frame,form);form.submit();}catch(e){cleanup();reject(Error("Could not connect to the request service."));}
  });
 }
 window.NAV_REQUESTS={createId,endpointOK,submit};
})();
