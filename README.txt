প্রমোশন আপডেট অর্ডন্যান্স কোর — Static website

ফাইল:
- index.html : ওয়েবসাইটের কাঠামো
- style.css  : ডিজাইন ও মোবাইল রেসপনসিভ স্টাইল
- script.js  : তারিখ, মোবাইল মেনু, অনুসন্ধান ও ডেমো ফর্ম

Cloudflare Pages (GitHub-connected project):
1. GitHub-এর Promo-Ord repository খুলুন।
2. পুরোনো index.html, style.css, script.js ফাইলের জায়গায় এই ZIP-এর ফাইলগুলো আপলোড/replace করুন।
3. Commit changes দিন।
4. Cloudflare Pages স্বয়ংক্রিয়ভাবে নতুন deployment করবে।

Build settings:
- Framework preset: None
- Build command: ফাঁকা
- Build output directory: / (ফাঁকা বা root)

গুরুত্বপূর্ণ:
- এটি একটি static frontend demo। বাস্তব OTP/login, admin panel, database এবং নিরাপদ PDF hosting এখনো যুক্ত করা হয়নি।
- ডকুমেন্ট অংশে প্রকৃত PDF ফাইল যোগ করতে হবে।
- ডিজাইনে ব্যানার/সৈনিকের জায়গায় CSS illustration ব্যবহার করা হয়েছে; আপনার দেওয়া ছবির সঙ্গে layout ও রঙের মিল রাখা হয়েছে, তবে এটি pixel-perfect copy নয়।
