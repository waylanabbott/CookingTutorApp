# Cooking Mastery - ASP.NET Core MVC Web App

A professional cooking tutoring website built with ASP.NET Core MVC, featuring an interactive cost calculator for personalized cooking lessons.

## Features

### Home Page
- Welcoming hero section introducing the cooking tutoring service
- Two beautiful images showcasing cooking techniques
- Detailed information about cooking lessons and what students will learn
- Professional navigation and footer
- Custom favicon

### Calculator Page
- Interactive tutoring cost calculator
- Input validation using jQuery
- Real-time calculation of lesson costs
- $50/hour standard tutoring rate
- Responsive design with smooth animations

## Technologies Used

- **ASP.NET Core 10.0** - MVC framework
- **Bootstrap 5** - Responsive UI framework
- **jQuery** - JavaScript library for calculator functionality
- **Custom CSS** - Consistent styling across pages

## Getting Started

### Prerequisites
- .NET 10.0 SDK or later
- Visual Studio, Visual Studio Code, or JetBrains Rider

### Running the Application

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd CookingTutorApp
   ```

2. Restore dependencies:
   ```bash
   dotnet restore
   ```

3. Run the application:
   ```bash
   dotnet run
   ```

4. Open your browser and navigate to `https://localhost:5001` or `http://localhost:5000`

## Project Structure

```
CookingTutorApp/
├── Controllers/
│   └── HomeController.cs          # Main controller with Index and Calculator actions
├── Views/
│   ├── Home/
│   │   ├── Index.cshtml           # Home page view
│   │   └── Calculator.cshtml      # Calculator page view
│   └── Shared/
│       └── _Layout.cshtml          # Shared layout with navigation and footer
├── wwwroot/
│   ├── css/
│   │   └── site.css                # Custom styles
│   ├── js/
│   │   └── calculator.js           # jQuery calculator logic
│   ├── images/                     # Cooking-related images
│   └── favicon.svg                 # Custom chef hat favicon
└── Program.cs                      # Application entry point
```

## Assignment Requirements Checklist

### First View (Home Page)
- ✅ Custom title on browser tab
- ✅ Custom chef hat favicon
- ✅ Welcoming heading
- ✅ Two cooking-related images
- ✅ Multiple paragraphs about cooking
- ✅ Professional footer with copyright and builder info
- ✅ Navigation to Calculator page

### Second View (Calculator)
- ✅ Input box for number of hours
- ✅ Validation for positive numbers
- ✅ Non-editable hourly rate display ($50/hour)
- ✅ Calculate button
- ✅ Output box showing total cost
- ✅ jQuery for calculations
- ✅ Navigation back to Home page

### Consistency
- ✅ Consistent design across both pages
- ✅ Shared layout with navigation and footer
- ✅ Cohesive color scheme and styling

## Author

**Waylan Abbott**

Built as part of an ASP.NET Core MVC web development course.

## Features Included

- Responsive design with Bootstrap 5
- Professional cooking images from Unsplash
- Interactive jQuery-powered calculator
- Clean, modern UI with custom color scheme

## License

This project is created for educational purposes.

---

© 2026 Cooking Mastery. All rights reserved.
