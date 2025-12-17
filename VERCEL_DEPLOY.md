# 🚀 Vercel Deployment Guide

คู่มือการ Deploy โปรเจกต์ AI Overview Tracker ขึ้น Vercel

## 📋 สิ่งที่ต้องเตรียม

1. **บัญชี Vercel** - สมัครได้ที่ [vercel.com](https://vercel.com)
2. **SerpAPI Key** - จำเป็นสำหรับการทำงานของ API
   - สมัครได้ที่ [serpapi.com](https://serpapi.com)
   - Free tier: 100 searches/month

## 🔧 ขั้นตอนการ Deploy

### วิธีที่ 1: Deploy ผ่าน Vercel Dashboard (แนะนำ)

1. **Push โค้ดขึ้น GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **เชื่อมต่อกับ Vercel**
   - ไปที่ [vercel.com/dashboard](https://vercel.com/dashboard)
   - คลิก "Add New Project"
   - เลือก GitHub repository ของคุณ
   - Vercel จะ detect โปรเจกต์อัตโนมัติ

3. **ตั้งค่า Environment Variables**
   - ในหน้า Project Settings → Environment Variables
   - เพิ่มตัวแปรต่อไปนี้:
     ```
     SERPAPI_KEY=your_serpapi_key_here
     ```
   - คลิก "Save"

4. **Deploy**
   - คลิก "Deploy"
   - รอให้ build เสร็จ (ประมาณ 2-3 นาที)

### วิธีที่ 2: Deploy ผ่าน Vercel CLI

1. **ติดตั้ง Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```
   - ตอบคำถามตามที่ถาม
   - เมื่อถามเกี่ยวกับ Environment Variables ให้เพิ่ม `SERPAPI_KEY`

4. **Production Deploy**
   ```bash
   vercel --prod
   ```

## ⚙️ Environment Variables

ตั้งค่าใน Vercel Dashboard → Project Settings → Environment Variables:

| Variable | Description | Required |
|----------|-------------|----------|
| `SERPAPI_KEY` | API key จาก SerpAPI | ✅ Yes |

## 📁 โครงสร้างไฟล์สำหรับ Vercel

```
/
├── api/              # Vercel Serverless Functions
│   ├── health.js    # Health check endpoint
│   └── search.js    # Search API endpoint
├── client/          # React frontend
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── vercel.json      # Vercel configuration
├── package.json     # Root dependencies for API
└── .vercelignore    # Files to ignore
```

## 🔍 ตรวจสอบการ Deploy

หลังจาก deploy เสร็จ:

1. **ทดสอบ Health Check**
   ```
   https://your-project.vercel.app/api/health
   ```
   ควรได้ response:
   ```json
   {
     "status": "ok",
     "timestamp": "...",
     "service": "NerdOptimize AI Overview Tracker API"
   }
   ```

2. **ทดสอบ Search API**
   ```
   https://your-project.vercel.app/api/search?q=what+is+seo
   ```

3. **ทดสอบ Frontend**
   - เปิด URL ที่ Vercel ให้มา
   - ลองค้นหาด้วย query ต่างๆ

## 🐛 Troubleshooting

### Build ล้มเหลว

- **ตรวจสอบ Node.js version**: ต้องเป็น 18.0.0 ขึ้นไป
- **ตรวจสอบ dependencies**: ตรวจสอบว่า `package.json` มี dependencies ครบ
- **ดู Build Logs**: ไปที่ Vercel Dashboard → Deployments → เลือก deployment → View Build Logs

### API ไม่ทำงาน

- **ตรวจสอบ Environment Variables**: ตรวจสอบว่า `SERPAPI_KEY` ถูกตั้งค่าแล้ว
- **ตรวจสอบ Function Logs**: ไปที่ Vercel Dashboard → Functions → เลือก function → View Logs
- **ทดสอบ API โดยตรง**: ใช้ curl หรือ Postman ทดสอบ endpoint

### Frontend ไม่แสดงผล

- **ตรวจสอบ Build Output**: ตรวจสอบว่า `client/dist` มีไฟล์อยู่
- **ตรวจสอบ Routes**: ตรวจสอบ `vercel.json` ว่า routes ถูกต้อง
- **ตรวจสอบ Console**: เปิด Browser DevTools ดู errors

## 📝 หมายเหตุสำคัญ

1. **Puppeteer ไม่รองรับบน Vercel**: 
   - Direct scraping ถูกปิดใช้งานบน Vercel เนื่องจาก Puppeteer มีขนาดใหญ่เกินไป
   - ใช้เฉพาะ SerpAPI เท่านั้น

2. **Function Timeout**:
   - Default timeout: 10 seconds (Hobby plan)
   - Pro plan: 60 seconds
   - ถ้าใช้เวลานานเกินไป อาจต้องอัปเกรด plan

3. **Rate Limits**:
   - SerpAPI Free tier: 100 searches/month
   - ถ้าใช้เกินต้องอัปเกรด plan

## 🔄 Update Deployment

เมื่อมีการเปลี่ยนแปลงโค้ด:

1. **Push ขึ้น GitHub**
   ```bash
   git add .
   git commit -m "Update code"
   git push
   ```

2. **Vercel จะ auto-deploy อัตโนมัติ** (ถ้าเชื่อมต่อกับ GitHub)
   - หรือใช้ `vercel --prod` ถ้าใช้ CLI

## 📚 เอกสารเพิ่มเติม

- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Serverless Functions](https://vercel.com/docs/functions)
- [SerpAPI Documentation](https://serpapi.com/search-api)

---

**Happy Deploying! 🚀**

