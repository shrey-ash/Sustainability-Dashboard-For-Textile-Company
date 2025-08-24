# Deployment Guide - Sustainability Dashboard

## Quick Start Deployment

### Option 1: Simple File-Based Deployment
1. Download/extract all project files
2. Place files in your web server's document root
3. Access via `http://your-domain.com/index.html`

### Option 2: Subdirectory Deployment  
1. Create a subfolder: `/sustainability-dashboard/`
2. Upload all files to this directory
3. Access via `http://your-domain.com/sustainability-dashboard/`

## File Structure
```
sustainability-dashboard/
├── index.html                 # Main dashboard page
├── style.css                  # Styling and layout
├── app.js                     # JavaScript functionality
├── sustainability_data.csv    # Historical metrics data
├── alerts_data.csv           # Alerts and notifications
├── dashboard_config.json     # Configuration settings
├── README.md                 # Project documentation
├── requirements.txt          # Technical requirements
└── deployment_guide.md       # This file
```

## Configuration

### Data Sources
- Update CSV files with your actual sustainability data
- Modify `dashboard_config.json` for company-specific settings
- Adjust thresholds and targets as needed

### Customization
- Update company branding in `index.html`
- Modify color scheme in `style.css`
- Adjust KPI calculations in `app.js`

## Security Considerations
- Enable HTTPS in production
- Restrict file access permissions
- Consider user authentication for sensitive data
- Regular security updates for web server

## Performance Optimization
- Enable gzip compression
- Set appropriate cache headers
- Optimize image assets
- Minify CSS/JS for production

## Troubleshooting

### Common Issues
1. **Charts not loading**: Check Chart.js CDN connection
2. **Data not displaying**: Verify CSV file paths and permissions
3. **Mobile layout issues**: Ensure viewport meta tag is present
4. **Filter not working**: Check JavaScript console for errors

### Browser Compatibility
- Test in target browsers before deployment
- Provide fallbacks for older browsers if needed
- Monitor console for JavaScript errors

## Monitoring and Maintenance
- Monitor server logs for errors
- Regular backup of data files
- Update data sources as needed
- Performance monitoring and optimization

## Support
For technical issues or questions, refer to the README.md file or contact the development team.
