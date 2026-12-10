const bnDate = new Intl.DateTimeFormat('bn-BD',{day:'numeric',month:'long',year:'numeric'});
document.getElementById('today').textContent = bnDate.format(new Date());
document.getElementById('year').textContent = new Intl.NumberFormat('bn-BD').format(new Date().getFullYear());
const toggle=document.getElementById('menuToggle');
const menu=document.getElementById('mobileMenu');
toggle.addEventListener('click',()=>{menu.classList.toggle('open');toggle.textContent=menu.classList.contains('open')?'×':'☰';});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');toggle.textContent='☰';}));
const searchable=[...document.querySelectorAll('.update-item,.policy-grid article,.doc-link')];
function search(){const q=document.getElementById('searchInput').value.trim().toLocaleLowerCase();const result=document.getElementById('searchResult');if(!q){result.textContent='অনুসন্ধানের জন্য একটি শব্দ লিখুন।';return;}const matches=searchable.filter(el=>el.innerText.toLocaleLowerCase().includes(q));result.textContent=matches.length?`${matches.length}টি মিল পাওয়া গেছে — সংশ্লিষ্ট বিভাগ নিচে দেখুন।`:'কোনো মিল পাওয়া যায়নি।';if(matches[0])matches[0].scrollIntoView({behavior:'smooth',block:'center'});}
document.getElementById('searchBtn').addEventListener('click',search);
document.getElementById('searchInput').addEventListener('keydown',e=>{if(e.key==='Enter')search();});
document.getElementById('contactBtn').addEventListener('click',()=>{const phone=document.getElementById('phone').value.replace(/\D/g,'');const msg=document.getElementById('contactMsg');msg.textContent=/^1\d{9}$/.test(phone)?'নম্বরটি ডেমো হিসেবে গ্রহণ করা হয়েছে। OTP সেবা এখনো চালু নয়।':'সঠিক ১০ সংখ্যার মোবাইল নম্বর লিখুন।';});
document.querySelectorAll('[data-doc]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();alert('এই ডকুমেন্টের আসল PDF ফাইল যুক্ত করা হলে এখানে ডাউনলোড হবে।');}));
