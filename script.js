const today = new Date();
document.getElementById('today').textContent = today.toLocaleDateString('bn-BD', {year:'numeric',month:'long',day:'numeric'});
document.getElementById('year').textContent = today.getFullYear().toLocaleString('bn-BD');
const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('mainNav');
toggle.addEventListener('click', () => nav.classList.toggle('open'));
document.getElementById('loginForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const phone = document.getElementById('phone').value.trim();
  if (!/^1\d{9}$/.test(phone)) {
    alert('সঠিক ১০ সংখ্যার বাংলাদেশি মোবাইল নম্বর লিখুন। +880 আলাদাভাবে যোগ করা আছে।');
    return;
  }
  alert('ডেমো নম্বর গ্রহণ করা হয়েছে। প্রকৃত OTP পাঠাতে SMS Gateway ও নিরাপদ Backend সংযুক্ত করতে হবে।');
});
document.getElementById('searchForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const q = document.getElementById('searchInput').value.trim();
  document.getElementById('searchMessage').textContent = q ? `“${q}” অনুসন্ধানের জন্য কনটেন্ট যুক্ত হলে ফলাফল দেখাবে।` : 'অনুসন্ধানের জন্য একটি শব্দ লিখুন।';
});
