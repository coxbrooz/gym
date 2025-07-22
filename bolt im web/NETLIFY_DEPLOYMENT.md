# Netlify Deployment Guide for Imprimatur Website

## 🚀 Quick Deployment Options

### Option 1: Automatic Git Deployment (Recommended)
1. **Go to Netlify**: https://app.netlify.com/start
2. **Connect to Git**: Choose GitHub
3. **Select Repository**: `coxbrooz/bolt-im-web-2`
4. **Build Settings**:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
   - Base Directory: (leave empty)
5. **Deploy**: Click "Deploy Site"

### Option 2: Manual Drag & Drop
1. **Build locally**: Run `npm run build`
2. **Go to Netlify**: https://app.netlify.com/drop
3. **Upload**: Drag the `dist` folder to the deployment area

## ⚙️ Configuration Files Added

### netlify.toml
- ✅ SPA routing configuration
- ✅ Asset caching optimization
- ✅ Security headers
- ✅ Build environment settings

## 🌟 Features Ready for Deployment

### Interactive Contact Features
- 📞 **Click-to-call**: `tel:+254701108911`
- 📧 **Interactive email**: Pre-filled professional messages
- 💬 **WhatsApp integration**: Direct chat functionality

### Enhanced User Experience
- 🗺️ **Google Maps**: Interactive office location
- 📱 **Mobile responsive**: Touch-optimized interface
- 🎨 **Modern design**: Orange/red brand theme
- ⚡ **Fast loading**: Optimized assets

## 🔧 Technical Specifications

### Build Configuration
- **Framework**: Vite + React + TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router (SPA)
- **Icons**: Lucide React

### Performance Optimizations
- Asset caching with long expiry
- Gzip compression enabled
- Security headers configured
- SEO-friendly routing

## 📱 Mobile Features
- Touch-optimized contact buttons
- Collapsible navigation menu
- Mobile-friendly Google Maps
- Responsive WhatsApp integration

## 🌐 After Deployment
Your website will be available at a Netlify URL (e.g., `amazing-site-name.netlify.app`)
You can later configure a custom domain if needed.

## 🎯 Contact Information Live
- **Phone**: +254 (0) 701 108911 (clickable)
- **Email**: info@im.co.ke (interactive)
- **WhatsApp**: Direct chat integration
- **Location**: Hatheru Road, Lavington (with Google Maps)
