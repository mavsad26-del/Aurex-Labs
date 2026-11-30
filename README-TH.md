# Aurex Labs Starter

## ไฟล์
- `index.html` — เว็บไซต์หลักจากไฟล์ v4 เดิม
- `admin.html` — หน้า Admin Dashboard เบื้องต้น
- `config.js` — ตั้งค่า Supabase URL และ publishable/anon key
- `supabase-setup.sql` — สร้างตาราง, RLS และ Storage bucket

## เริ่มต้น
1. สร้าง Supabase project
2. เปิด SQL Editor แล้วรัน `supabase-setup.sql`
3. ไปที่ Project Settings > API แล้วคัดลอก Project URL และ publishable key (หรือ anon key)
4. ใส่ค่าใน `config.js`
5. สร้างบัญชีผู้ดูแลผ่าน Supabase > Authentication > Users
6. คัดลอก User UID แล้วรัน SQL นี้ใน SQL Editor โดยแทน UID:
   `insert into public.admin_users (user_id) values ('ใส่-USER-UID-ตรงนี้');`
7. อัปโหลดไฟล์ทั้งหมดไป GitHub repository โดยให้ `index.html` อยู่ที่ root
8. เปิด GitHub Pages จาก Settings > Pages > Deploy from a branch > main > /(root)
9. เปิด `https://USERNAME.github.io/aurex-labs/admin.html` เพื่อเข้าหน้าแอดมิน

## สำคัญ
- ห้ามใส่ service_role key ใน `config.js` หรือไฟล์ที่เผยแพร่สาธารณะ
- Admin dashboard นี้เป็น starter รุ่นแรก: เพิ่ม/ลบข้อมูลและแสดงรายการได้; การแก้ไขรายการเดิมและอัปโหลดไฟล์โดยตรงจะเพิ่มในขั้นถัดไป
- ก่อนเปิดใช้จริง ตรวจสอบ RLS และทดสอบด้วยบัญชีทั่วไปอีกครั้ง
- หน้าเว็บหลัก v4 ยังเป็นหน้าเดิมในชุดนี้; การดึงข้อมูลจากตาราง Supabase มาแสดงบนหน้าแรกจะเป็นขั้นตอน integration ถัดไป
