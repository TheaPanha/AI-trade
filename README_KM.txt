AI XAUUSD GPT PRO — LIVE PRICE + OPENAI AI ANALYSIS

មុខងារ
- Live quote XAU/USD តាម Twelve Data API
- AI explanation តាម OpenAI API (gpt-4.1-mini)
- Paper risk calculator
- មិនភ្ជាប់ Broker និងមិនបញ្ជាទិញ/លក់ពិត

DEPLOY ទៅ VERCEL
1. Upload ឯកសារទាំងអស់ក្នុង folder នេះទៅ GitHub repository (index.html ត្រូវនៅ root)។
2. Vercel > Project > Settings > Environment Variables។
3. បង្កើត TWELVE_DATA_API_KEY = API key របស់ Twelve Data។
4. បង្កើត OPENAI_API_KEY = API key ថ្មីរបស់ OpenAI។ កុំដាក់ key ក្នុង app.js ឬ index.html។
5. ជ្រើស Production, Preview, Development តាមការប្រើប្រាស់ រួច Save។
6. Deployments > Redeploy deployment ចុងក្រោយ ដើម្បីឲ្យ env vars មានប្រសិទ្ធភាព។
7. បើក Website ហើយចុច Refresh។

API KEYS
- Twelve Data: https://twelvedata.com/ (ត្រូវមាន API key និង plan ដែលអនុញ្ញាត XAU/USD quote)
- OpenAI: https://platform.openai.com/api-keys (បង្កើត secret key ថ្មី)
- កុំផ្ញើ API key ក្នុង chat, GitHub ឬ frontend។ បើ key ចាស់ធ្លាប់បង្ហាញជាសាធារណៈ សូម revoke និងបង្កើតថ្មី។

TROUBLESHOOTING
- Live price unavailable: ពិនិត្យ TWELVE_DATA_API_KEY, provider quota និង symbol XAU/USD។
- AI unavailable: ពិនិត្យ OPENAI_API_KEY, billing/usage និង Vercel Function Logs។
- បន្ទាប់ពីកែ Environment Variables ត្រូវ Redeploy។

ចំណាំ៖ Quote មួយមិនគ្រប់គ្រាន់សម្រាប់ RSI/MACD/EMA ឬ signal ដែលអាចទុកចិត្តបានទេ។ ការវិភាគ AI ជាការអប់រំ មិនមែនជាដំបូន្មានវិនិយោគ។
