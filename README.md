# Golpocchole Codeforces 🏆

A competitive programming platform with storytelling explanations in Bangla/Bengali language.

## Features 🚀

- **User Authentication**: JWT-based secure authentication system
- **Problem Explanations**: Create and share detailed explanations in Bengali
- **Multi-language Support**: C++, C, Java, Python code solutions
- **Search & Filter**: Find explanations by problem, difficulty, or programming language  
- **Interactive Dashboard**: User-friendly dashboard with recent explanations
- **Responsive Design**: Modern UI that works on desktop and mobile
- **Real-time Navigation**: Persistent top navigation with search functionality

## Tech Stack 💻

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **express-validator** for input validation

### Frontend  
- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Hook Form** for form handling
- **Zod** for schema validation

## Project Structure 📁

```
golpocchole-codeforces/
├── backend/                 # Node.js API server
│   ├── config/             # Database and app configuration
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Authentication and validation middleware
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── services/          # Business logic
│   ├── utils/             # Helper utilities
│   └── server.js          # Entry point
├── frontend/               # Next.js application
│   ├── src/
│   │   ├── app/           # App Router pages
│   │   ├── components/    # Reusable UI components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # API services
│   │   └── types/         # TypeScript type definitions
│   └── public/            # Static assets
└── README.md
```

## Getting Started 🏃‍♂️

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account or local MongoDB
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/BadhonAhmad/golpocchole-codeforces-.git
   cd golpocchole-codeforces-
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env file with your MongoDB connection string
   npm start
   ```

3. **Setup Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

### Environment Variables

Create `.env` file in the backend directory:

```bash
# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/golpocchole-codeforces

# JWT Configuration  
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-refresh-secret-key

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

## Features in Detail 📋

### Authentication System
- User registration and login
- JWT-based token authentication
- Refresh token mechanism
- Profile management

### Explanation Management
- Create explanations with Bengali content
- Code syntax highlighting
- Difficulty levels (Easy, Medium, Hard)
- Programming language categorization
- Like and view tracking

### Search & Discovery
- Search explanations by problem name or content
- Filter by programming language and difficulty
- Pagination for large result sets

### User Experience
- Responsive navigation bar
- Real-time search suggestions
- Cache management for fresh data
- Bengali language support

## API Endpoints 🛣️

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/profile` - Get user profile

### Explanations
- `GET /api/explanations` - Get all explanations
- `POST /api/explanations` - Create explanation
- `GET /api/explanations/:id` - Get single explanation
- `PUT /api/explanations/:id` - Update explanation
- `DELETE /api/explanations/:id` - Delete explanation
- `POST /api/explanations/:id/like` - Toggle like

## Contributing 🤝

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License 📄

This project is licensed under the ISC License.

## Author 👨‍💻

**Nobel Ahmad Badhon**
- GitHub: [@BadhonAhmad](https://github.com/BadhonAhmad)

---

Made with ❤️ for the Bengali programming community
