# Viewing the Logo Showcase

To view all logo variants, sizes, and design guidelines in the browser:

## Option 1: Temporary Route (Quick View)

1. Open `src/App.jsx`
2. Import the LogoShowcase component at the top:
   ```jsx
   import LogoShowcase from './components/LogoShowcase';
   ```
3. Temporarily replace the main content return with:
   ```jsx
   return <LogoShowcase />;
   ```
4. View in browser at `http://localhost:3000`
5. Revert changes when done

## Option 2: Add a Hidden Route

Add a query parameter check to show the logo showcase:

In `src/App.jsx`, add this before the main return:

```jsx
// Check for logo showcase mode
if (window.location.search.includes('logo')) {
  return <LogoShowcase />;
}
```

Then visit: `http://localhost:3000?logo`

## Option 3: Export Logo as Image

To export the logo as an image file:

1. Open browser DevTools (F12)
2. In Console, run:
   ```javascript
   const svg = document.querySelector('svg');
   const svgData = new XMLSerializer().serializeToString(svg);
   const canvas = document.createElement('canvas');
   canvas.width = 512;
   canvas.height = 512;
   const ctx = canvas.getContext('2d');
   const img = new Image();
   img.onload = () => {
     ctx.drawImage(img, 0, 0);
     const pngUrl = canvas.toDataURL('image/png');
     const downloadLink = document.createElement('a');
     downloadLink.href = pngUrl;
     downloadLink.download = 'discipletrack-logo.png';
     downloadLink.click();
   };
   img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
   ```

## Logo Component Usage

The logo is already integrated in the app header. To use it elsewhere:

```jsx
import Logo from './components/Logo';

// Color variant (default)
<Logo className="w-8 h-8" variant="color" />

// White variant (for dark backgrounds)
<Logo className="w-12 h-12" variant="white" />

// Monochrome variant
<Logo className="w-16 h-16" variant="dark" />
```

## Available Variants

- **color**: Navy blue (#0A2540) with gold (#D4AF37) accents
- **white**: All white for dark backgrounds
- **dark**: Monochrome navy blue for single-color applications
