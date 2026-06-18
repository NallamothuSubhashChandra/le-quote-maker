# le-quote-maker Website

A beautiful, responsive landing page for the Discord app that transforms memorable messages into stylish deep quote images.

## 🚀 Quick Start

### Local Development

1. **Open in browser:**
   ```bash
   # Simply open index.html in your browser
   open index.html
   ```

2. **Run a local server (recommended):**
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js
   npx http-server
   ```

   Then visit: `http://localhost:8000`

### File Structure

```
website/
├── index.html              # Single-page application
├── css/
│   └── style.css          # Responsive styling (mobile-first)
├── js/
│   └── main.js            # Interactive features (accordion, lightbox)
├── assets/
│   └── example-quotes/    # Sample quote images
│       ├── quote-1.png
│       ├── quote-2.png
│       └── quote-3.png
├── netlify.toml           # Netlify deployment config
└── README.md              # This file
```

## 🎨 Features

- **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- **Dark Theme** - Matches Discord's aesthetic
- **Interactive Sections** - FAQ accordion, image gallery with lightbox
- **Smooth Animations** - Gradient blobs, fade-ins, and transitions
- **Fast Loading** - Static site, zero external dependencies (except fonts)
- **Accessible** - Semantic HTML, keyboard navigation

## 📱 Page Sections

1. **Hero** - Eye-catching headline with CTA buttons
2. **How It Works** - 3-step visual guide to using the app
3. **Features** - 6 key features highlighted with icons
4. **Examples** - Gallery of sample quote images
5. **FAQ** - Collapsible accordion with common questions
6. **CTA** - Call-to-action to add the bot
7. **Footer** - Links and credits

## 🔗 Discord OAuth2 Integration

The website includes a pre-configured Discord OAuth2 authorization link:
```
https://discord.com/oauth2/authorize?client_id=1517118968140398772&permissions=34816&integration_type=0&scope=bot+applications.commands
```

This link is embedded in all CTA buttons ("Add to Discord").

## 🚀 Deployment to Netlify

### Option 1: Deploy via GitHub (Recommended)

1. **Create a GitHub repository:**
   ```bash
   cd website
   git init
   git add .
   git commit -m "Initial commit: le-quote-maker website"
   git push -u origin main
   ```

2. **Connect to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Choose your GitHub repo
   - Leave build settings as default (static site)
   - Click "Deploy"

3. **Custom domain (optional):**
   - In Netlify dashboard, go to Domain settings
   - Add your custom domain

### Option 2: Manual Deployment

1. **Drag and drop:**
   - Go to [netlify.com/drop](https://netlify.com/drop)
   - Drag the `website` folder
   - Your site is live!

### Option 3: Netlify CLI

```bash
npm install -g netlify-cli
cd website
netlify deploy --prod
```

## ⚙️ Configuration

- **Build command:** None (static site)
- **Publish directory:** `.` (current folder)
- **Environment variables:** None required

## 📊 Performance Metrics

Optimize with Lighthouse:
- Performance: >90
- Accessibility: >95
- Best Practices: >90
- SEO: >90

## 🖼️ Customizing Gallery Images

To add your own quote images:

1. Generate quote images using the Discord bot
2. Save as PNG files to `assets/example-quotes/`
3. Name them `quote-1.png`, `quote-2.png`, etc.
4. Update image alt text in `index.html` if desired

**Image Specifications:**
- Dimensions: 1200 × 675px (16:9)
- Format: PNG
- Max file size: 500KB per image

## 🎯 Customization

### Colors
Edit CSS variables in `css/style.css`:
```css
:root {
    --color-primary: #5865f2;
    --color-accent: #9c27b0;
    --color-bg: #0f0f0f;
    /* ... */
}
```

### Fonts
Modify font sizes in `css/style.css` to match your brand.

### Content
Edit text directly in `index.html` sections.

## 🔒 Security

- All links are validated
- No external API calls
- No analytics tracking by default
- Security headers configured in `netlify.toml`

## 📝 License

This website is part of the le-quote-maker Discord bot project.

## 🤝 Support

For issues or suggestions, refer to the bot's repository or documentation.

---

**Made with 💜 for Discord**
