const now = new Date();
document.getElementById('year').textContent = now.getFullYear();
document.getElementById('today').textContent = new Intl.DateTimeFormat('bn-BD',{day:'numeric',month:'long',year:'numeric'}).format(now);

const loginBtn = document.getElementById('loginBtn');
loginBtn.addEventListener('click', () => {
  const value = document.getElementById('mobile').value.trim();
  const msg = document.getElementById('loginMessage');
  if (!/^1\d{9}$/.test(value)) {
    msg.textContent = 'সঠিক ১০ সংখ্যার মোবাইল নম্বর লিখুন।';
    msg.style.color = '#c0392b';
    return;
  }
  msg.textContent = 'এটি শুধু নমুনা ফর্ম। বাস্তব OTP-এর জন্য নিরাপদ ব্যাকএন্ড ও SMS সেবা সংযুক্ত করতে হবে।';
  msg.style.color = '#087b48';
});

const form = document.getElementById('searchForm');
form.addEventListener('submit', event => {
  event.preventDefault();
  const query = document.getElementById('searchInput').value.trim().toLocaleLowerCase('bn');
  const items = [...document.querySelectorAll('.update')];
  let found = 0;
  items.forEach(item => {
    const match = !query || item.textContent.toLocaleLowerCase('bn').includes(query);
    item.hidden = !match;
    if (match) found++;
  });
  document.getElementById('searchMessage').textContent = query
    ? (found ? `${found}টি আপডেট পাওয়া গেছে।` : 'মিল পাওয়া যায়নি। অন্য শব্দ দিয়ে চেষ্টা করুন।')
    : 'সকল আপডেট দেখানো হচ্ছে।';
  document.getElementById('updates').scrollIntoView({behavior:'smooth',block:'start'});
});

document.querySelectorAll('[data-demo]').forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  alert('এখানে অনুমোদিত PDF ফাইলের লিংক যুক্ত করতে হবে।');
}));
