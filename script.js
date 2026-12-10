const bnDate = new Intl.DateTimeFormat('bn-BD',{day:'numeric',month:'long',year:'numeric'});
document.getElementById('today').textContent=bnDate.format(new Date());
document.getElementById('year').textContent=new Intl.NumberFormat('bn-BD').format(new Date().getFullYear());
const toggle=document.getElementById('menuToggle');
const menu=document.getElementById('mobileMenu');
toggle.addEventListener('click',()=>menu.classList.toggle('open'));
menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>menu.classList.remove('open')));
const searchable=[...document.querySelectorAll('.update-row,.info-card,.doc-row')];
function searchSite(){const q=document.getElementById('searchInput').value.trim().toLocaleLowerCase();const result=document.getElementById('searchResult');if(!q){result.textContent='অনুসন্ধানের জন্য একটি শব্দ লিখুন।';return;}const hits=searchable.filter(el=>el.innerText.toLocaleLowerCase().includes(q));result.textContent=hits.length?` ${new Intl.NumberFormat('bn-BD').format(hits.length)}টি মিল পাওয়া গেছে।`:'কোনো মিল পাওয়া যায়নি।';if(hits[0])hits[0].scrollIntoView({behavior:'smooth',block:'center'});}
document.getElementById('searchBtn').addEventListener('click',searchSite);
document.getElementById('searchInput').addEventListener('keydown',e=>{if(e.key==='Enter')searchSite();});
document.getElementById('contactBtn').addEventListener('click',()=>{const number=document.getElementById('phone').value.replace(/\D/g,'');const message=document.getElementById('contactMsg');message.textContent=/^1\d{9}$/.test(number)?'নম্বরটি গ্রহণ করা হয়েছে। যোগাযোগ/OTP সেবা চালু করতে ব্যাকএন্ড সংযোগ প্রয়োজন।':'সঠিক ১০ সংখ্যার মোবাইল নম্বর লিখুন।';});
document.querySelectorAll('[data-doc]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();alert('এই PDF ডকুমেন্টটি এখনো আপলোড করা হয়নি। প্রকৃত ফাইল যুক্ত হলে ডাউনলোড চালু হবে।');}));
