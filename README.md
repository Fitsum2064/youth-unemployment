# CityWorks 🏙️

**A city-based platform that helps unemployed youth find local short-term jobs based on skills and availability, not CVs.**

Built for the Cursor Hackathon 2026.

![CityWorks Preview](https://via.placeholder.com/800x400?text=CityWorks+Preview)

## 🎯 Problem We're Solving

- Youth can't find work fast
- Employers need local help quickly
- CVs and experience block beginners
- Existing platforms are too complex or global

## ✨ Solution

CityWorks connects youth to nearby jobs in their city within days, not months.

- **No CV required** - Skill-based profiles
- **Location-based matching** - Find jobs in your neighborhood
- **Fast employer posting** - 2-minute job creation
- **One-click apply** - No cover letters needed

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- (Optional) Supabase account for production

### Installation

```bash
# Clone the repository
cd hackathon

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### ⚠️ Windows Users

If you get `npm is not recognized`, Node.js may not be in your PATH. See [WINDOWS_SETUP.md](WINDOWS_SETUP.md) for a quick fix.

### Demo Mode

The app works out of the box with demo data - no database setup required! 

Demo accounts:
- **Youth**: Click "Demo Youth" on login page
- **Employer**: Click "Demo Employer" on login page

### Production Setup (Optional)

1. Create a [Supabase](https://supabase.com) project
2. Run the schema from `supabase/schema.sql`
3. Copy `.env.local.example` to `.env.local` and fill in your keys:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_key
```

## 🏗️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth
- **Maps**: Google Maps API
- **Icons**: Lucide React

## 📱 Features

### For Youth
- ✅ Sign up with email
- ✅ Select skills (checkbox grid)
- ✅ Set availability (days + time slots)
- ✅ Browse nearby jobs with filters
- ✅ View job details with map
- ✅ One-click apply
- ✅ Track application status

### For Employers
- ✅ Post jobs in 2 minutes
- ✅ Choose required skills
- ✅ Set location + pay
- ✅ View applicants with profiles
- ✅ Accept/reject applications

## 📁 Project Structure

```
hackathon/
├── app/                      # Next.js App Router
│   ├── page.tsx             # Landing page
│   ├── (auth)/              # Auth routes (login, signup)
│   └── (dashboard)/         # Protected routes
│       ├── youth/           # Youth dashboard
│       ├── employer/        # Employer dashboard
│       └── jobs/[id]/       # Job detail page
├── components/              # React components
│   ├── ui/                  # Base UI components
│   ├── JobCard.tsx
│   ├── JobMap.tsx
│   ├── SkillSelector.tsx
│   └── AvailabilitySelector.tsx
├── lib/                     # Utilities
│   ├── supabase/            # Supabase clients
│   ├── auth-context.tsx     # Auth provider
│   ├── demo-data.ts         # Demo data
│   └── constants.ts         # Skills, neighborhoods
├── types/                   # TypeScript types
└── supabase/               # Database schema
```

## 🎨 Design Highlights

- Modern, clean UI with gradient accents
- Mobile-responsive design
- Smooth animations and transitions
- Accessible components
- Dark mode ready (extend Tailwind config)

## 🗺️ User Flows

### Youth Flow
1. Visit website → Sign up
2. Choose city + neighborhood
3. Select skills
4. Set availability
5. Browse & filter jobs
6. Apply in one click
7. Track applications

### Employer Flow
1. Visit website → Sign up as employer
2. Post job (2-minute form)
3. See local youth applicants
4. Review skills & availability
5. Accept or decline

## 🔧 Configuration

### Skills List
Edit `lib/constants.ts` to customize available skills:

```typescript
export const SKILLS = [
  'Cleaning',
  'Retail',
  'Helper',
  // Add more...
]
```

### Neighborhoods
Configure for your city in `lib/constants.ts`:

```typescript
export const NEIGHBORHOODS = [
  'Downtown',
  'Mission District',
  // Add your areas...
]
```

## 📊 Database Schema

See `supabase/schema.sql` for the complete schema including:
- Users table (extends auth.users)
- Jobs table
- Applications table
- Row Level Security policies
- Indexes for performance

## 🤝 Contributing

This is a hackathon project, but contributions are welcome!

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📝 License

MIT License - feel free to use this for your own projects!

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons by [Lucide](https://lucide.dev/)
- Database by [Supabase](https://supabase.com/)

---

**Built with ❤️ for the Cursor Hackathon 2026**

