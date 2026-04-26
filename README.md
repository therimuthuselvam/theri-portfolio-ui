# Resume UI - Modern Angular Resume Application

A professional, responsive, and accessible resume/CV web application built with Angular 14, featuring dark/light theme support, animations, and modern best practices.

## 🚀 Features

- **Responsive Design**: Optimized for mobile, tablet, and desktop devices
- **Dark/Light Theme**: Toggle between themes with persistent preference
- **Accessibility**: WCAG 2.1 AA compliant with semantic HTML and ARIA labels
- **Modern Architecture**: Service-based data management with OnPush change detection
- **Animations**: Smooth transitions and fade-in effects
- **Print Optimized**: Clean print styles for PDF generation
- **Type Safety**: Strict TypeScript configuration
- **Performance**: Optimized bundle size and lazy loading

## 📋 Prerequisites

- Node.js 18.x or higher
- npm 10.x or higher
- Angular CLI 14.2.2

## 🛠️ Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd resume-ui
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Navigate to `http://localhost:4200/`

## 🏗️ Project Structure

```
resume-ui/
├── src/
│   ├── app/
│   │   ├── models/              # TypeScript interfaces and types
│   │   │   └── resume.model.ts  # Resume data models
│   │   ├── services/            # Business logic and data services
│   │   │   ├── resume-data.service.ts  # Resume data management
│   │   │   └── theme.service.ts        # Theme switching logic
│   │   ├── resume-sections/     # Feature components
│   │   │   ├── profile-details/
│   │   │   ├── skills/
│   │   │   ├── known-languages/
│   │   │   ├── experience-details/
│   │   │   └── education-details/
│   │   ├── app.component.*      # Root component
│   │   └── app.module.ts        # Main module
│   ├── assets/                  # Static assets
│   │   ├── images/             # Profile photos
│   │   └── pdf/                # Resume PDFs
│   ├── styles.css              # Global styles and theme variables
│   └── index.html              # Main HTML file
├── angular.json                # Angular CLI configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies and scripts
```

## 🎨 Architecture

### Data Management

- **Service Layer**: Centralized data management using `ResumeDataService`
- **Reactive Programming**: RxJS Observables for data streams
- **Type Safety**: Strongly typed models for all data structures

### Component Strategy

- **Smart/Dumb Pattern**: Container components manage data, presentation components display it
- **OnPush Change Detection**: Optimized performance with immutable data patterns
- **Accessibility First**: Semantic HTML, ARIA labels, and keyboard navigation

### Theming

- **CSS Variables**: Dynamic theme switching without page reload
- **System Preference**: Respects user's OS theme preference
- **Persistent Storage**: Theme preference saved in localStorage

## 📝 Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm run watch` - Build with watch mode
- `npm test` - Run unit tests
- `ng serve` - Alternative to npm start
- `ng build --configuration production` - Production build

## 🎯 Key Technologies

- **Angular 14.2.2**: Modern web framework
- **TypeScript 4.7.2**: Type-safe JavaScript
- **RxJS 7.5.0**: Reactive programming
- **Angular Material 14.2.7**: UI component library

## 🔧 Configuration

### Updating Resume Data

Edit `src/app/services/resume-data.service.ts` to update:

- Personal information
- Skills
- Languages
- Work experience
- Education

### Customizing Theme

Modify CSS variables in `src/styles.css`:

```css
:root {
  --primary-color: #4dabf7;
  --secondary-color: #339af0;
  /* ... other variables */
}
```

### Adding New Sections

1. Generate a new component:

```bash
ng generate component resume-sections/new-section
```

2. Add data model in `src/app/models/resume.model.ts`
3. Update service in `src/app/services/resume-data.service.ts`
4. Include component in `resume-sections.component.html`

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📱 Responsive Breakpoints

- Mobile: 320px - 480px
- Tablet: 481px - 799px
- Desktop: 800px+

## ♿ Accessibility Features

- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Screen reader optimized
- Color contrast compliance
- Reduced motion support

## 🖨️ Print Support

The application includes optimized print styles:

- Removes interactive elements
- Adjusts colors for print
- Prevents page breaks within sections
- Optimizes layout for A4/Letter paper

## 🚀 Performance Optimizations

- OnPush change detection strategy
- Lazy loading for images
- Optimized bundle size
- Tree-shaking enabled
- AOT compilation
- Service worker ready (PWA capable)

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**Theri Muthu Selvam**

- Email: theriselvam37@gmail.com
- Phone: 9578765915

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📞 Support

For support, email theriselvam37@gmail.com

---

Built with ❤️ using Angular
