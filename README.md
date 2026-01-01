# Dhruv Ram - VFX Generalist Portfolio

A modern, responsive portfolio website for showcasing VFX work and demo reels.

## Structure

- **index.html** - Main HTML structure
- **style.css** - Styling with responsive design
- **script.js** - Interactive JavaScript behaviors

## Required Assets

To complete your portfolio website, you need to add the following files to this directory:

### 1. Logo Image
- **File name**: `logo.png` (or update the src in index.html)
- **Location**: Place in the same directory as index.html
- **Recommended size**: 300x300px or similar square/logo format

### 2. Demo Reel Video
- **File name**: `demo-reel.mp4` (or update the src in index.html)
- **Location**: Place in the same directory as index.html
- **Format**: MP4 (H.264 codec recommended for best compatibility)
- **Note**: You can also use a YouTube/Vimeo embed instead

### 3. Resume PDF
- **File name**: `resume.pdf` (or update the href in index.html)
- **Location**: Place in the same directory as index.html

## Customization

### Update Your Email
In `index.html`, line 48, update:
```html
<a href="mailto:your.email@example.com" class="btn btn-email">
```
Replace `your.email@example.com` with your actual email address.

### Using Video Embed Instead of File
If you want to use YouTube or Vimeo instead of a local video file, replace the video section (lines 36-41) with:

**For YouTube:**
```html
<div class="video-container">
  <iframe class="demo-reel" 
          src="https://www.youtube.com/embed/YOUR_VIDEO_ID" 
          frameborder="0" 
          allowfullscreen>
  </iframe>
  <p class="video-caption">Demo Reel</p>
</div>
```

**For Vimeo:**
```html
<div class="video-container">
  <iframe class="demo-reel" 
          src="https://player.vimeo.com/video/YOUR_VIDEO_ID" 
          frameborder="0" 
          allowfullscreen>
  </iframe>
  <p class="video-caption">Demo Reel</p>
</div>
```x`

And add this CSS to `style.css`:
```css
.demo-reel {
  aspect-ratio: 16 / 9;
  border: none;
}
```

### Color Scheme
The site uses a dark blue theme. To change colors, update these CSS variables:
- Background gradient: `style.css` line 9
- Primary accent: #4a90e2 and #67b5ff
- Text colors: #ffffff (white) and #a0b0d0 (light blue-gray)

### Add More Tabs
The navigation has 5 tabs. To make them functional:
1. Create new HTML pages (e.g., `work.html`, `2d-art.html`, etc.)
2. Update the href attributes in the navigation links

## Features

✅ **Responsive Design** - Looks great on desktop, tablet, and mobile
✅ **Smooth Animations** - Fade-in effects and hover interactions
✅ **Video Player** - Embedded demo reel with controls
✅ **Email Contact** - Direct email link button
✅ **Resume Download** - Button to open/download your resume
✅ **Modern UI** - Clean, professional dark theme

## Testing

Open `index.html` in a web browser to preview your site. For the best experience:
1. Use a modern browser (Chrome, Firefox, Safari, Edge)
2. Test on different screen sizes
3. Make sure all your assets (logo, video, resume) are in place

## Deployment

To publish your site:
- **GitHub Pages**: Push to a repository and enable GitHub Pages
- **Netlify**: Drag and drop your folder to Netlify
- **Vercel**: Import your project to Vercel
- **FTP**: Upload all files to your web hosting

## Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support  
- Safari: ✅ Full support
- IE11: ⚠️ Limited support (consider adding polyfills)

## License

This portfolio template is free to use and customize for your personal portfolio.
