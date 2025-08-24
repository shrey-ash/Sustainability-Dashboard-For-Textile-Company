# Sustainability Dashboard for Textile Manufacturing

## Project Overview
This comprehensive sustainability dashboard is designed for the Head of Sustainability at a textile manufacturing company to monitor key sustainability metrics including energy, water, waste, and emissions.

## Project Structure

### Data Files
- `sustainability_data.csv` - Historical sustainability metrics data (16,470+ records)
- `alerts_data.csv` - Alert and notification data (100+ records)  
- `dashboard_config.json` - Configuration settings and thresholds

### Web Application Files
- `index.html` - Main dashboard interface
- `style.css` - Styling and responsive design
- `app.js` - Interactive functionality and data visualization

### Documentation
- `README.md` - This file
- `requirements.txt` - Dependencies and setup requirements
- `deployment_guide.md` - Deployment instructions

## Features Implemented

### Must-Have Features ✅
1. **Filters & Defaults** - Time, unit, department, and shift filtering
2. **KPI & Overall Performance Tiles** - Five interactive dashboard tiles
3. **Click-to-Explore** - Detailed insights pages for each metric
4. **Critical Alerts System** - Real-time notifications and alerts panel
5. **Insights Section** - Comprehensive analytics and trend analysis
6. **Graphs & Comparisons** - Multiple chart types and visualizations
7. **Goals Progress Tracker** - Target vs actual performance monitoring
8. **Export & Reporting** - PDF/CSV export functionality
9. **Refresh Button** - Manual and automatic data refresh

### Good-to-Have Features ✅
1. **Sticky Notes/Comments** - Annotation capabilities
2. **Event Overlay on Graphs** - Operational event markers
3. **Comparison View** - Side-by-side metric comparisons
4. **Action Tracker** - Task management for sustainability actions
5. **Custom Alerts/Rules** - User-defined threshold notifications

## Data Schema

### Sustainability Metrics
- Date, Unit, Department, Shift
- Energy consumption (kWh)
- Water usage (liters)
- Waste generation (kg)
- CO2 emissions (kg)
- Production output (kg)
- Intensity metrics (per unit production)

### Alerts Structure
- Alert ID, timestamp, type, severity
- Unit, department, shift affected
- Description and resolution status
- Assignment and priority information

## Deployment Instructions

### Local Development
1. Extract all files to a web server directory
2. Open `index.html` in a modern web browser
3. Ensure all CSV and JSON files are in the same directory

### Production Deployment
1. Upload all files to web server
2. Configure HTTPS for secure access
3. Set up automated data feeds (if available)
4. Configure user authentication (if required)

## Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Support and Maintenance
For technical support or feature requests, contact the development team.

## Version History
- v1.0.0 - Initial release with all core features
- v1.1.0 - Added export functionality and advanced filtering
- v1.2.0 - Enhanced mobile responsiveness and performance optimization

---
© 2025 EcoTextile Manufacturing Ltd. - Sustainability Dashboard Project
