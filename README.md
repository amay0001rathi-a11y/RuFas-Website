# RuFas - Rural Farm Simulation Website

A dynamic agricultural simulation platform with interactive 3D isometric visualization, inspired by modern farm management tools.

## Features

- **Interactive 3D Farm Scene**: Isometric visualization of farm elements including barns, silos, animals, crops, and equipment
- **Real-time Animations**: Smooth animations for tractors, animals, and environmental elements
- **Input-Driven Configuration**: Configure your farm with various parameters:
  - Animal management (count, type, health monitoring)
  - Crop selection and field size
  - Soil type and pH levels
  - Feed and fertilizer scheduling
  - Manure management

## Project Structure

```
RuFas-Website/
├── index.html              # Main HTML page
├── src/
│   ├── styles.css          # Styles and animations
│   ├── scene-renderer.js   # Isometric 3D rendering engine
│   ├── animations.js       # Animation controllers and effects
│   └── app.js              # Main application logic
├── assets/                 # Static assets (images, icons)
└── public/                 # Public files
```

## Getting Started

### Running Locally

1. Clone this repository
2. Open `index.html` in a modern web browser
3. Or use a local server:
   ```bash
   npx http-server -p 8080
   ```
4. Navigate to `http://localhost:8080`

### Using the Application

1. **Configure Your Farm**: Use the input cards to set up your farm parameters
   - Adjust animal count and type
   - Select crop varieties
   - Configure soil and fertilizer settings

2. **Update Scene**: Click the "Update Scene" button to regenerate the farm visualization with your settings

3. **Reset**: Use the "Reset Inputs" button to return to default values

## Input Categories

- **Data**: Import EEE data files
- **Animals**: Configure animal count and species (cattle, pig, chicken)
- **Animal Health**: Enable health monitoring
- **Config**: Upload configuration files
- **Crops**: Select crop type and field size
- **Crop Configurations**: Upload crop-specific configs
- **Feed**: Set feed amounts
- **Fertilizer Schedule**: Configure fertilization frequency
- **Field**: Upload field layout files
- **Manure**: Enable collection and scheduling
- **Soil**: Set soil type and pH levels

## Technologies Used

- Pure HTML5, CSS3, and JavaScript (no frameworks)
- Canvas API for 2D rendering
- Isometric projection mathematics
- CSS animations and transitions

## Browser Compatibility

Works best in modern browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT License - Feel free to use and modify

## Author

Created for Cornell Fall Option Studio - Agricultural Simulation Project
