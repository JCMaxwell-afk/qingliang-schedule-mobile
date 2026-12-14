self.addEventListener('notificationclick',event=>{
  if(event.notification.tag!=='schedule-update')return;
  event.notification.close();
  event.waitUntil((async()=>{
    const pages=await clients.matchAll({type:'window',includeUncontrolled:true});
    const target=pages.find(p=>p.url.split(/[?#]/)[0]===self.registration.scope);
    if(target){await target.focus();target.postMessage('schedule-show-release')}
    else await clients.openWindow(self.registration.scope);
  })());
});
