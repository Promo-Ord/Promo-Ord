# Promo-Ord — প্রাথমিক ওয়েবসাইট

এটি “প্রমোশন আপডেট অর্ডন্যান্স কোর” প্রকল্পের responsive static homepage starter।

## ফাইল
- `index.html` — বাংলা হোমপেজ
- `style.css` — ডিজাইন ও মোবাইল responsive layout
- `script.js` — মেনু, নম্বর validation ও demo search

## GitHub-এ আপলোড
1. GitHub-এ `Promo-Ord` repository খুলুন।
2. **Add file → Upload files** নির্বাচন করুন।
3. এই ZIP-এর ভেতরের তিনটি ফাইল (`index.html`, `style.css`, `script.js`) আপলোড করুন।
4. **Commit changes** চাপুন।

## Cloudflare
এটি static site; Cloudflare Pages-এ build command ফাঁকা রেখে output directory হিসেবে `/` বা `.` ব্যবহার করে deploy করা যাবে। Cloudflare Workers-এর `npx wrangler deploy` workflow এই static Pages setup-এর সঙ্গে এক নয়—সঠিক Pages project flow বেছে নিন।

## গুরুত্বপূর্ণ সীমাবদ্ধতা
- বর্তমান OTP ফর্মটি শুধু UI/demo; এটি কোনো SMS পাঠায় না।
- প্রকৃত OTP login-এর জন্য secure backend, SMS provider, rate limiting, expiry, verification, abuse protection ও privacy policy প্রয়োজন।
- Admin panel, database, file upload, roles/permissions এখনো implement করা হয়নি।
- “নমুনা” আপডেট/ডকুমেন্ট বাস্তব সরকারি তথ্য নয়; যাচাইকৃত তথ্য দিয়ে প্রতিস্থাপন করতে হবে।
