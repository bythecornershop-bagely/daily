'use strict'
// Only the official Apps Script deployment URL belongs in this configuration.
// Never put credentials, spreadsheet IDs, forecasts or employee identifiers here.
const endpoint='https://script.google.com/macros/s/AKfycbx_yT85Lkqr7Ud_exjtDq43IU5eL33IHCgj21V_zoJpULOP8NZJRe2bDz0HrhG4w6-gYA/exec'
const el=id=>document.getElementById(id)
const valid=/^https:\/\/script\.google\.com\/macros\/s\/[a-zA-Z0-9_-]{20,}\/exec$/.test(endpoint)
function update(){
 const usable=valid && navigator.onLine
 el('go').hidden=!usable
 if(usable)el('go').href=endpoint
 else el('go').removeAttribute('href')
 el('info').textContent=!navigator.onLine?'인터넷에 연결한 후 다시 열어 주세요.':!valid?
 '운영 주소를 확인할 수 없습니다. 관리자에게 문의해 주세요.':
 '매장 비밀번호로 로그인해 주세요.'
}
update()
window.addEventListener('online',update)
window.addEventListener('offline',update)
let invitation
window.addEventListener('beforeinstallprompt',e=>{
 e.preventDefault()
 invitation=e
 el('install').hidden=false
})
el('install').onclick=async()=>{
 if(!invitation)return
 const event=invitation
 invitation=null
 el('install').hidden=true
 try {await event.prompt();await event.userChoice}catch{el('help').open=true}
}
window.addEventListener('appinstalled',()=>{el('install').hidden=true;invitation=null})
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{el('help').open=true})
