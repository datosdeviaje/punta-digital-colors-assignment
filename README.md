# Colors Search Assignment - Punta Digital

A comprehensive color exploration tool built with Next.js that allows users to discover and search through beautiful color palettes. This assignment demonstrates modern React development practices, TypeScript implementation, and responsive design.

## 🎨 Features

### Core Functionality
- **Real-time Color Search**: Instant search functionality that filters colors by name as you type
- **Comprehensive Color Display**: Each color shows name, HEX, and RGB values
- **Interactive Color Cards**: Clickable color cards with hover effects and smooth animations
- **Color Modal**: Detailed color information modal with copy-to-clipboard functionality
- **Responsive Grid Layout**: Adaptive grid system that works across all device sizes

### User Interface
- **Modern Design**: Clean, minimalist interface with smooth transitions
- **Responsive Layout**: Fully responsive design that adapts from mobile to desktop
- **Interactive Elements**: Hover effects, click animations, and visual feedback
- **Accessibility**: Proper ARIA labels and keyboard navigation support
- **Dark Mode Support**: CSS variables for easy theme switching

### Technical Implementation
- **TypeScript**: Full type safety throughout the application
- **Custom Hooks**: Reusable hooks for color filtering and modal management
- **Component Architecture**: Modular component structure for maintainability
- **Performance Optimized**: Efficient search algorithms and React best practices
- **SEO Optimized**: Comprehensive metadata and Open Graph tags

## 🛠️ Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Font**: Geist Sans and Geist Mono
- **Development**: Turbopack for fast development builds

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and Tailwind CSS
│   ├── layout.tsx           # Root layout with metadata and fonts
│   └── page.tsx             # Home page with color search functionality
├── components/
│   ├── index.ts             # Component exports
│   ├── SearchBar.tsx        # Search input component
│   ├── CardColor.tsx        # Individual color card component
│   ├── ModalColor.tsx       # Color details modal
│   └── Header.tsx           # Page header component
├── hooks/
│   ├── index.ts             # Hook exports
│   ├── useColorFilter.ts    # Color filtering logic
│   └── useColorModal.ts     # Modal state management
├── data/
│   └── colors.ts            # Color dataset with 150+ colors
└── types/
    └── color.ts             # TypeScript color interfaces
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd punta-digital-colors-assignment
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 💡 Key Components

### SearchBar Component
- Real-time search with debounced input
- Responsive design with proper focus states
- Clear search functionality

### CardColor Component
- Displays color name, HEX, and RGB values
- Interactive hover effects with scale animation
- Click handler for modal opening
- Accessible color contrast

### ModalColor Component
- Detailed color information display
- Copy-to-clipboard functionality for HEX and RGB values
- Smooth open/close animations
- Backdrop click and ESC key support

### Custom Hooks

#### useColorFilter
- Manages search term state
- Filters colors based on name matching
- Case-insensitive search implementation

#### useColorModal
- Handles modal open/close state
- Manages selected color data
- Provides modal interaction methods

## 🎯 Features Implemented

### Search Functionality
- ✅ Real-time color search by name
- ✅ Case-insensitive matching
- ✅ Instant results display
- ✅ "No results found" state handling

### Color Display
- ✅ Color name, HEX, and RGB values
- ✅ Visual color preview
- ✅ Responsive card layout
- ✅ Smooth hover animations

### Interactive Elements
- ✅ Clickable color cards
- ✅ Modal with detailed color information
- ✅ Copy-to-clipboard functionality
- ✅ Keyboard navigation support

### Responsive Design
- ✅ Mobile-first approach
- ✅ Adaptive grid layout (2-5 columns)
- ✅ Touch-friendly interactions
- ✅ Optimized for all screen sizes

### Performance & SEO
- ✅ Optimized React components
- ✅ Efficient search algorithms
- ✅ Comprehensive SEO metadata
- ✅ Open Graph and Twitter Card support

## 📊 Color Dataset

The application includes a carefully curated dataset of **60 colors** organized into **12 main color families**:

### Color Families (5 variants each):
- **Green**: Forest greens to lime greens (#006400 to #7CFC00)
- **Orange**: Dark orange to peach tones (#FF8C00 to #FFC87C)  
- **Purple**: Deep purple to medium orchid (#800080 to #BA55D3)
- **Red**: Crimson to fire brick reds (#E60000 to #B22222)
- **Yellow**: Pure yellow to golden yellows (#FFFF00 to #FFEB75)
- **Blue**: True blue to sky blue variants (#0000FF to #87CEEB)
- **Pink**: Light pink to medium violet red (#FFC0CB to #C71585)
- **Brown**: Saddle brown to sandy brown (#8B4513 to #F4A460)
- **Gray**: Medium gray to light gray (#808080 to #DCDCDC)
- **Black**: Pure black to dim gray (#000000 to #696969)
- **White**: Pure white to ivory tones (#FFFFFF to #FFFFF0)
- **Cyan**: Pure cyan to turquoise shades (#00FFFF to #40E0D0)

Each color includes:
- **Name**: Color family identifier
- **HEX value**: 6-digit hexadecimal color code
- **RGB value**: Red, Green, Blue color notation

## 🎨 Design Features

### Visual Design
- Clean, modern interface
- Consistent spacing and typography
- Smooth transitions and animations
- Professional color presentation

### User Experience
- Intuitive search functionality
- Quick access to color information
- Seamless modal interactions
- Responsive across all devices

## 📝 Development Highlights

### Code Quality
- TypeScript for type safety
- Component-based architecture
- Custom hooks for state management
- Clean, maintainable code structure

### Performance
- Efficient search implementation
- Optimized component rendering
- Fast development with Turbopack
- Minimal bundle size

## 👨‍💻 Author

**David Alejandro Tovar de la Rosa**
- Assignment for: Punta Digital
- Built with: Next.js, TypeScript, Tailwind CSS

## 📄 License

This project is created as an assignment for Punta Digital.

---

*This project demonstrates modern React development practices, TypeScript implementation, and responsive design principles in a practical color exploration application.*
