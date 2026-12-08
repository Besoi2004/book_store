# Tiệm Sách Hư Vô

Hiệu sách trực tuyến full-stack (MongoDB, Express, React, Node.js): 20 thể loại, phí giao đồng giá 30.000đ, tích điểm và hạng thành viên.

- Trang web: https://tiemsachhuvostore.vercel.app
- API: https://book-store-4i9k.vercel.app

## Tính năng

**Người dùng**
- Đăng ký / đăng nhập bằng Email hoặc Google (Firebase Auth)
- Duyệt, tìm và lọc sách theo thể loại; danh sách yêu thích
- Giỏ hàng, đặt hàng (COD / chuyển khoản), theo dõi và huỷ đơn
- Mã giảm giá, điểm thưởng, hạng thành viên (Đồng / Bạc / Vàng / Kim cương)
- Gửi yêu cầu liên hệ theo chủ đề, nhận thông báo khi đơn hàng hay yêu cầu được cập nhật

**Quản trị** (`/dashboard`)
- Thống kê doanh thu, đơn hàng, sách bán chạy
- Quản lý sách, đơn hàng, người dùng, mã giảm giá, yêu cầu liên hệ, hạng thành viên

## Công nghệ

| Phần | Công nghệ |
|------|-----------|
| Frontend | React 19, Vite 7, Tailwind CSS 3, Redux Toolkit / RTK Query |
| Backend | Node.js, Express 5, Mongoose 9 |
| Database | MongoDB (Atlas khi deploy, Docker khi chạy local) |
| Xác thực | Firebase Auth cho khách hàng (token kiểm tra bằng `jose`), JWT cho admin |
| Deploy | Vercel (frontend và backend là hai project riêng) |

## Cấu trúc thư mục

```
book_store-main/
├── frontend/              # React + Vite
│   ├── public/book.json   # 20 sách mẫu (dùng cho seedBooks.js)
│   └── src/
│       ├── components/    # Navbar, Footer, ...
│       ├── context/       # AuthContext, thông báo hạng
│       ├── pages/         # home, books, user, dashboard
│       ├── redux/         # store và các RTK Query API
│       └── utils/
└── backend/               # Express API
    ├── index.js           # Entry point, kết nối MongoDB
    ├── createAdmin.js     # Tạo / đặt lại tài khoản admin
    ├── seedBooks.js       # Nạp sách mẫu vào database trống
    ├── initializeRanks.js # Tạo 4 hạng thành viên
    └── src/               # books, orders, users, coupons, contacts, notifications, ranks, stats, middleware
```

## Chạy local

Cần Node.js 20+, Docker (hoặc một MongoDB bất kỳ) và một Firebase project có bật Email/Password và Google.

### 1. Database

```bash
docker run -d --name bookstore-mongo --restart unless-stopped -p 127.0.0.1:27018:27017 -v bookstore-mongo-data:/data/db mongo:7
```

### 2. Backend

```bash
cd backend
npm install
```

Tạo `backend/.env`:

```env
DB_URL=mongodb://127.0.0.1:27018/bookstore
JWT_SECRET_KEY=chuoi_bi_mat_dai_ngau_nhien
FIREBASE_PROJECT_ID=your_firebase_project_id
FRONTEND_URL=http://localhost:5173
PORT=5000
```

Backend đọc `DB_URL`, nếu không có thì đọc `MONGODB_URI`. Database luôn là `bookstore`.

Nạp dữ liệu lần đầu rồi chạy:

```bash
npm run init-ranks                          # 4 hạng thành viên
node seedBooks.js                           # 20 sách mẫu (chỉ khi collection trống)
node createAdmin.js <username> <email> [password]
npm run start:dev                           # hoặc npm start
```

`createAdmin.js`: bỏ trống password thì script tự sinh mật khẩu và ghi vào `backend/.admin.local` (đã gitignore). Chạy lại với cùng username/email để đặt lại mật khẩu.

### 3. Frontend

```bash
cd frontend
npm install
```

Tạo `frontend/.env.local`:

```env
VITE_API_URL=http://localhost:5000
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

```bash
npm run dev    # http://localhost:5173
```

### Kiểm tra

```bash
cd backend && npm test        # test middleware xác thực
cd frontend && npm run lint && npm run build
```

## API chính

| Method | Endpoint | Mô tả | Quyền |
|--------|----------|-------|-------|
| GET | `/api/books` | Danh sách sách | Công khai |
| GET | `/api/ranks` | Danh sách hạng | Công khai |
| POST | `/api/auth/admin` | Đăng nhập admin, trả JWT | Công khai |
| GET / PUT | `/api/users/:email` | Hồ sơ người dùng (PUT tạo mới nếu chưa có) | Chính chủ / admin |
| POST | `/api/users/:email/favorites/:bookId` | Bật / tắt yêu thích | Chính chủ |
| POST | `/api/orders` | Tạo đơn hàng | Đăng nhập |
| GET | `/api/orders/email/:email` | Đơn hàng của người dùng | Chính chủ / admin |
| POST | `/api/orders/:id/cancel` | Huỷ đơn COD đang chờ xác nhận, hoàn kho | Chính chủ / admin |
| GET | `/api/orders` | Tất cả đơn hàng | Admin |
| POST | `/api/contacts` | Gửi yêu cầu liên hệ | Công khai |
| GET | `/api/notifications/:email` | Thông báo của người dùng | Chính chủ |

Người dùng gửi Firebase ID token, admin gửi JWT, cả hai qua header `Authorization: Bearer <token>`.

## Deploy (Vercel)

- **Backend** (project `book-store-4i9k`, thư mục `backend/`): biến môi trường `MONGODB_URI` (tạo tự động bởi tích hợp MongoDB Atlas của Vercel) hoặc `DB_URL`, cùng `JWT_SECRET_KEY`, `FIREBASE_PROJECT_ID`, `FRONTEND_URL`.
- **Frontend** (project `tiemsachhuvo_store`, thư mục `frontend/`): các biến `VITE_*` như trên, với `VITE_API_URL` là URL của backend.
- Thêm domain của frontend vào **Firebase → Authentication → Authorized domains** để đăng nhập Google hoạt động.

Đẩy lên `main` thì cả hai project tự deploy.
