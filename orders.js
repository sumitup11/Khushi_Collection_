(() => {
 const dialog=$('checkout'), form=$('shipping'), auth=firebase.auth(), db=firebase.firestore();
 const upiId = '8791864043@nyes';
 const tell = text => $('feedback').textContent = text;
 let pending = false;
 auth.onAuthStateChanged(() => {
   dialog.close();
   form.reset();
   tell('');
   $('transfer').hidden=true;
 });
 $('backShop').onclick=()=>dialog.close();
 async function ready() {
   try {
     await db.doc('checkoutStatus/readyV1').get({source:'server'});
   } catch {return false}
   try {
     await db.doc('checkoutStatus/blocked').get({source:'server'});
     return false;
   } catch (error) {return error.code==='permission-denied'}
 }
 $('send').onclick=async()=>{
   if (!auth.currentUser || pending || !Object.keys(bag).length) return;
   const user=auth.currentUser;
   $('send').disabled=true;
   $('send').textContent='Checking checkout…';
   const active=await ready();
   $('send').disabled=false;
   $('send').textContent='Checkout →';
   if(user!==auth.currentUser || !$('cart').open || !Object.keys(bag).length)return;
   if(!active){
     $('fallback').hidden=false;
     return;
   }
   $('cart').close();
   $('checkoutTitle').textContent='Delivery details';
   $('transfer').hidden=true;
   form.hidden=false;
   tell('');
   const bill=invoice(bag);
   $('summary').textContent='Delivery '+money(bill.delivery)+' · Total '+money(bill.total);
   if (!form.elements.recipient.value) form.elements.recipient.value=auth.currentUser.displayName || '';
   dialog.showModal();
 };
 dialog.oncancel=e=>{if(pending)e.preventDefault()};
 form.onsubmit=async event=>{
   event.preventDefault();
   const user=auth.currentUser;
   if (!user || pending) return;
   const details=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v.trim()]));
   if(!details.recipient || details.address.length<10)return tell('Enter your name and full delivery address.');
   const items={...bag}, bill=invoice(items);
   if(!bill.total)return tell('Your bag is empty.');
   if(Object.values(items).some(n=>n>99))return tell('Maximum 99 pieces per size.');
   pending=true;
   $('place').disabled=$('backShop').disabled=true;
   tell('Submitting your order…');
   const ref=db.collection('orders').doc();
   try {
     await db.runTransaction(async tx=>{
       tx.set(ref,{...details,items,uid:user.uid,email:user.email,paid:false,version:1,created:firebase.firestore.FieldValue.serverTimestamp()});
     });
     if(auth.currentUser!==user)return;
     bag={}; save(); render(); form.reset(); form.hidden=true;
     $('checkoutTitle').textContent='Order received';
     const online=details.method==='upi';
     tell('Order ID '+ref.id+'\n'+money(bill.total)+(online?' · Awaiting payment':' · Cash on delivery'));
     $('transfer').hidden=!online;
     $('payNow').hidden=!upiId;
     if(online && upiId){
       $('payNow').href='upi://pay?pa='+encodeURIComponent(upiId)+'&pn=Khushi%20Collection&am='+bill.total+'.00&cu=INR&tn='+ref.id;
       $('payNow').textContent='Pay '+money(bill.total)+' with UPI';
     }
   }catch(e){
     if(auth.currentUser===user)tell('Order not confirmed. Do not pay. Contact the store before retrying. '+e.code);
   }finally{pending=false;$('place').disabled=$('backShop').disabled=false}
 };
})();
