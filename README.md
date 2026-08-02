# 🚗 CarClassifieds (MERN Stack)

> Buy, sell, and browse cars — all in one place.

A full-stack car classifieds web application built with the MERN stack. Users can sign up (with email OTP verification), log in, post car advertisements with images, and browse/search listings by category and city. Each user manages their own ads through a private profile, all secured with JWT authentication.

---

## 🚀 Features

- 🔐 **User Authentication** — Signup with Email OTP Verification + JWT Login
- 📝 **Advertisement Management** — Post, Edit, Delete car ads
- 🔍 **Search & Filter** — By keyword, category, and city, with pagination
- 🗂️ **Categories** — Sedan, SUV, Hatchback, Convertible, and more
- 🖼️ **Image Upload** — Multer based, up to 5 images per ad
- 👤 **Profile Page** — View and manage your own listings
- ✉️ **Contact Form** — Sends email via Nodemailer
- 🔒 **Protected Routes** — Only logged-in users can post/manage ads
- 💾 **Persistent Login** — Stay logged in after page refresh
- 📱 **Responsive Design** — Built with Tailwind CSS + Bootstrap modals

---

## 🛠️ Tech Stack

| Frontend | Backend |
|----------|---------|
| React.js (Vite) | Node.js |
| Redux Toolkit | Express.js |
| Tailwind CSS + Bootstrap | MongoDB |
| React Router DOM | Mongoose |
| Axios | JWT Authentication |
| React Toastify | Bcrypt (Password Hashing) |
| | Multer (Image Upload) |
| | Nodemailer (OTP + Contact Emails) |

---

## 📂 Project Structure

```
car-classifieds/
│
├── client/                      # React Frontend (Vite)
│   └── src/
│       ├── api/                 # axiosInstance + endpoint modules
│       ├── app/                 # Redux store
│       ├── features/            # authSlice, adSlice, categorySlice, citySlice
│       ├── components/          # Navbar, Footer, Carousel, SearchBar
│       │                        # LoginModal, SignupModal, PostAdModal
│       │                        # EditAdModal, EditProfileModal, AdCard
│       ├── layouts/             # PublicLayout, PrivateLayout
│       ├── pages/                # Home, AdsList, CarDetails, Profile
│       │                         # About, Contact, VerifyOtp
│       ├── App.jsx               # Routes
│       └── main.jsx              # Entry point
│
├── server/                      # Node/Express Backend
│   ├── config/                  # db.js, mailer.js
│   ├── controllers/             # auth, user, ad, category, city, contact
│   ├── middlewares/             # auth, validate, upload, rateLimiter, errorHandler
│   ├── models/                  # User, Otp, Category, City, Advertisement
│   ├── routes/                  # auth, user, ad, category, city, contact
│   ├── utils/                   # generateToken, sendEmail, apiResponse, ApiError
│   ├── uploads/                 # Uploaded ad/profile images
│   └── server.js                # Main server file
│
└── README.md
```

---

## ⚙️ Environment Variables

Create a `.env` file inside the `server/` folder and add:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
CLIENT_URL=http://localhost:5173
```

Create a `.env` file inside the `client/` folder and add:

```
VITE_API_URL=http://localhost:5000/api
```

---

## ▶️ Run Locally

### 1️⃣ Clone the repository
```bash
git clone https://github.com/Haider981wassem/car-classifieds.git
```

### 2️⃣ Install dependencies

📂 Backend
```bash
cd server
npm install
```

📂 Frontend
```bash
cd client
npm install
```

### 3️⃣ Start the app

📂 Backend
```bash
npm run dev
```

📂 Frontend
```bash
npm run dev
```

---

## 🎯 Key Highlights

- Clean and modular architecture (backend MVC + frontend feature-based Redux slices)
- Reusable components (AdCard used across Home, Search, Category, Profile)
- RESTful API design with consistent response format
- Secure JWT authentication + email OTP verification
- User-specific ad ownership (users can only edit/delete their own ads)
- Persistent login via localStorage + Redux Toolkit
- Rate-limited auth/OTP/contact endpoints

---

## 🔮 Future Improvements

- Admin dashboard for ad moderation
- Cloud image storage (S3/Cloudinary)
- Refresh tokens for longer sessions
- Real-time chat between buyer and seller

---

## 👨‍💻 Author

**Muhammad Haider Waseem**
GitHub: [@Haider981wassem](https://github.com/Haider981wassem)

---

## ⭐ Support

If you like this project, give it a star ⭐ on GitHub!
