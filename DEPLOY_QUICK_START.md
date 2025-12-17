# 🚀 Quick Start - Deploy to Vercel

## ขั้นตอนง่ายๆ 3 ขั้นตอน

### 1. เตรียม SerpAPI Key
- ไปที่ [serpapi.com](https://serpapi.com) สมัครบัญชี (ฟรี 100 searches/month)
- Copy API Key ของคุณ

### 2. Push โค้ดขึ้น GitHub
```bash
git init
git add .
git commit -m "Ready for Vercel deployment"
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 3. Deploy บน Vercel
1. ไปที่ [vercel.com](https://vercel.com) → Sign in
2. คลิก "Add New Project"
3. เลือก GitHub repository ของคุณ
4. **ตั้งค่า Environment Variable:**
   - Key: `SERPAPI_KEY`
   - Value: `<your-serpapi-key>`
5. คลิก "Deploy"

**เสร็จแล้ว!** 🎉 

Vercel จะให้ URL มา เช่น `https://your-project.vercel.app`

## 📝 ไฟล์ที่สร้างไว้แล้ว

✅ `vercel.json` - Configuration สำหรับ Vercel
✅ `api/health.js` - Health check endpoint
✅ `api/search.js` - Search API endpoint
✅ `package.json` - Dependencies สำหรับ API functions
✅ `.vercelignore` - Files ที่ไม่ต้อง deploy

## ⚠️ หมายเหตุ

- **Puppeteer ไม่ทำงานบน Vercel** - ใช้เฉพาะ SerpAPI เท่านั้น
- ต้องตั้งค่า `SERPAPI_KEY` ใน Environment Variables
- Function timeout: 10s (Hobby) / 60s (Pro)

## 🐛 ถ้ามีปัญหา

ดู `VERCEL_DEPLOY.md` สำหรับรายละเอียดเพิ่มเติม

