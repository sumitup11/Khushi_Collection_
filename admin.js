document.getElementById('refresh').onclick = () => location.reload();
(() => {


 const status=text=>$('status').textContent=text;
 const login=$('signin').querySelector('button');
 let pending=new Set();
 let stopRequests=()=>{};
 let generation=0, limit=25, orders=[], stop=()=>{};
 const ready=auth.setPersistence(firebase.auth.Auth.Persistence.SESSION).catch(()=>auth.setPersistence(firebase.auth.Auth.Persistence.NONE));
 function clear(){
   pending.clear(); stopRequests(); $("requestList").replaceChildren();
   generation++; stop(); orders=[]; $('panel').hidden=true;
   $('results').replaceChildren();
   for(const id of ['number','paid','unpaid'])$(id).textContent='';
   $('query').value=$('filter').value='';
   limit=25;
 }
 $('signin').onsubmit=async e=>{
   e.preventDefault();
   if(login.disabled)return;
   login.disabled=true;login.textContent='Signing in…';status('Connecting securely…');
   try{
     await ready;
     await auth.signInWithEmailAndPassword($('email').value.trim(),$('password').value);
   }catch(err){
     status(err.code==='auth/network-request-failed'?'Check your internet connection and retry.':'Sign in failed. Check your email and password.');
   }finally{
     $('password').value='';login.disabled=false;login.textContent='View orders';
   }
 };
 $('logout').onclick=async()=>{
   if($('logout').disabled)return;
   $('logout').disabled=true;clear();$('access').hidden=true;
   status('Signing out…');
   try{await auth.signOut()}
   catch{status('Sign out failed. Please click Log out again.')}
   finally{$('logout').disabled=false}
 };
 async function watch(user){
   stop();
   const run=++generation;
   const current=()=>run===generation && auth.currentUser===user;
   let latest=null;
   $('more').disabled=true;
   function fail(err){
     if(!current())return;
     clear();
     status(err.code==='permission-denied'?'Access denied. Use the owner account.':'Unable to load orders. Check connection and permissions, then refresh.');
   }
   function display(){
     if(!current()||!latest)return;
     orders=latest.docs.slice(0,limit);
     $('more').hidden=latest.size<=limit;
     $('more').disabled=false;
     $('panel').hidden=false;
     status('Live · '+new Date().toLocaleTimeString()+' · Confirm receipt before marking Paid.');
     draw();
   }
   // Only subscribe after the server confirms owner access and private rules.
   try { await checkAccess('admin'); }
   catch (err) { fail(err); return; }
   if (!current()) return;
   stopRequests();
   stopRequests=watchRequests(user,ids=>{if(current()){pending=ids;draw();}});
   stop=db.collection('orders100').orderBy('created','desc').limit(limit+1).onSnapshot({includeMetadataChanges:true},snap=>{
     if(!current()||snap.metadata.hasPendingWrites)return;
     if(snap.metadata.fromCache){latest=null;$('panel').hidden=true;$('results').replaceChildren();status('Connecting to the order server…');return}
     latest=snap;display();
   },fail);
 }
 $('more').onclick=()=>{if(auth.currentUser){limit+=25;watch(auth.currentUser)}};
 auth.onAuthStateChanged(user=>{
   clear();
   $('access').hidden=!!user;
   $('logout').hidden=!user;
   if(!user)return status('Use your store owner account.');
   status('Checking owner access and loading orders…');
   watch(user);
 });
 function add(parent,tag,text,cls=''){
   const node=document.createElement(tag);
   node.textContent=text;node.className=cls;parent.append(node);return node;
 }
 function draw(){
   const results=$('results'), q=$('query').value.trim().toLowerCase(), filter=$('filter').value;
   results.replaceChildren();
   let paid=0,unpaid=0;
   for(const doc of orders){
     const o=doc.data(), bill=orderBill(o), method=o.method.toUpperCase(), state=o.paid?'Paid':'Unpaid';
     if(o.stage!=='Cancelled' && !bill.legacy && !bill.invalid){if(o.paid)paid+=bill.total;else unpaid+=bill.total;}
     if(filter && ![state,method,o.stage].includes(filter))continue;
     if(![doc.id,o.recipient,o.email,o.phone].join(' ').toLowerCase().includes(q))continue;
     const card=add(results,'div','','ticket'), top=add(card,'div','','ticketHead');
     add(top,'h2',o.recipient);
     add(top,'strong',method+' · '+state+' · '+(bill.total===null?'Review required':money(bill.total)));
     add(card,'p',doc.id+' · '+o.created.toDate().toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})+' IST');
     add(card,'p',o.phone+' · '+o.email+'\n'+o.address+' – '+o.pin);
     add(card,'p',orderSummary(o));
     if (bill.invalid) continue;
     const progress=add(card,'p','Shipping · '+o.stage);
     if(pending.has(doc.id)){add(card,'p','Cancellation pending. Review the request before shipping.');continue;}
     if(o.stage==='Cancelled') {
       if(o.paid) add(card,'p','Check refund separately.');
       continue;
     }
     const next=stages[stages.indexOf(o.stage)+1];
     if(next){
       const advance=add(card,'button','Move to '+next,'advance');
       if(next==='Delivered' && !o.paid){
         advance.disabled=true;
         progress.textContent+=' · Confirm payment before delivery';
       }
       advance.onclick=async()=>{
         if(!confirm('Move '+doc.id+' to '+next+'?'))return;
         advance.disabled=true;
         try{
           const patch={stage:next};
           if(next==='Delivered' && await requestsEnabled())patch.deliveredAt=serverTime();
           await doc.ref.update(patch);
         }
         catch{status('Status update failed. Refresh and retry.');advance.disabled=false}
       };
     }
     const button=add(card,'button',o.paid?'Mark unpaid':'Mark paid');
     if (o.stage==='Delivered') button.hidden=true;
     button.onclick=async()=>{
       if(!confirm('Verify prices independently and confirm funds first. '+(o.paid?'Reverse payment status for ':'Confirm receipt of ')+(bill.total===null?'unknown amount':money(bill.total))+' · '+doc.id+'?'))return;
       button.disabled=true;
       try{await doc.ref.update({paid:!o.paid})}
       catch{status('Update failed. Check payment status again.');button.disabled=false}
     };
   }
   $('number').textContent=orders.length;$('paid').textContent=money(paid);$('unpaid').textContent=money(unpaid);
   if(!results.childElementCount)add(results,'p','No matching orders.');
 }
 $('query').oninput=$('filter').onchange=draw;
})();
