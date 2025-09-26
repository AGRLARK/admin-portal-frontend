# Admin Portal

A Next.js admin portal for managing partners, built with TypeScript, Tailwind CSS, and MongoDB.

## Getting Started

### 1. Install dependencies

```bash
npm install
# or
pnpm install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your MongoDB connection string:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/admin_portal?retryWrites=true&w=majority
```

### 3. Seed the database with sample data

```bash
npm run seed
```

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Default Admin Credentials

For testing purposes, use these credentials:

- **Email**: test1@gmail.com
- **Password**: test1234

Or create a new admin account via the registration page.

## Project Structure

```
├── app/
│   ├── dashboard/          # Main dashboard page
│   ├── login/              # Login page
│   └── register/           # Registration page
├── components/
│   ├── ui/                 # Reusable UI components
│   ├── LoginForm.tsx       # Login form component
│   ├── RegisterForm.tsx    # Registration form component
│   ├── Navbar.tsx          # Navigation bar
│   ├── PartnerCard.tsx     # Partner display card
│   ├── PartnerList.tsx     # Partner listing with pagination
│   └── SearchBar.tsx       # Advanced search component
├── context/
│   └── AuthContext.tsx     # Authentication context
```

## API Endpoints

### Authentication

- `POST /api/auth/login` - Admin login
- `POST /api/auth/register` - Admin registration
- `POST /api/auth/logout` - Admin logout

### Partners

- `GET /api/partners` - Get all partners (with search/filter)
- `POST /api/partners` - Create a new partner
- `PUT /api/partners/:id` - Update a partner
- `DELETE /api/partners/:id` - Delete a partner

## Environment Variables

Required environment variables:

- `MONGODB_URI`: MongoDB connection string
- `NEXTAUTH_SECRET`: Secret key for session management
- `NEXTAUTH_URL`: Application URL (for production)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.