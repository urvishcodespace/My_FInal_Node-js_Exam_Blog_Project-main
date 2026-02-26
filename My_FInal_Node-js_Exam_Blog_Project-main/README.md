# BlissBlog - Premium Content Platform

GlowBlog is a full-featured, extraordinary blog management system built with Node.js, Express, and MongoDB. It features a stunning glassmorphism UI, robust authentication, and role-based access control.

## 🚀 Features

- **Premium UI/UX**: Modern dark theme with floating capsule navbar and interactive glassmorphism effects.
- **Authentication**: Secure JWT-based authentication using HTTP-only cookies.
- **Role-Based Access (RBAC)**:
  - **User**: Can create, edit, and delete their own articles.
  - **Admin**: Has full control to manage (edit/delete) any article on the platform.
- **Full CRUD Support**: Create, Read, Update, and Delete articles with ease.
- **Community Interaction**: Full-featured commenting system on every article.
- **Responsive Design**: Optimized for all screen sizes from mobile to ultra-wide desktops.
- **Advanced Architecture**: Clean separation of Backend and Frontend logic.

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB (via Mongoose)
- **Authentication**: JSON Web Tokens (JWT), Bcrypt.js
- **Frontend**: EJS (Embedded JavaScript Templates), Custom CSS3
- **Tools**: Cookie-Parser, Dotenv, Body-Parser

## 📂 Project Structure

```text
GlowBlog/
├── backend/
│   ├── controllers/    # Business logic (Auth, Articles, Comments)
│   ├── models/         # Mongoose Schemas (User, Article, Comment)
│   ├── routes/         # API & View endpoints
│   ├── middlewares/    # JWT Auth & Role-based gates
│   ├── app.js          # Main entry point
│   └── .env            # Environment configuration
└── frontend/
    ├── views/          # EJS Templates & Partials
    └── public/         # Styles & Client assets
```

## ⚙️ Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Manasvi2102/My_FInal_Node-js_Exam_Blog_Project.git
   ```

2. **Install dependencies**:
   ```bash
   cd backend
   npm install
   ```

3. **Environment Variables**:
   Create a `.env` file in the `backend` folder with the following:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/blog_project
   JWT_SECRET=your_secret_key
   ```

4. **Run the application**:
   ```bash
   node app.js
   ```

5. **Visit the app**: Open `http://localhost:3000` in your browser.

## 📝 License

This project was developed for the Node.js Practical Exam. All rights reserved.
