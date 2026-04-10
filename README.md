Yoga Studio Booking System
An MVC-based web application designed to manage yoga course registrations and session bookings. This project was developed as part of the WAD2 Coursework, focusing on server-side rendering, routing, and database integration.

🚀 Getting Started
Prerequisites
Node.js (v18 or higher recommended)

npm (comes with Node.js)

Installation
Clone the repository to your local machine.

Install the necessary dependencies:

Bash
npm install
Start the application:

Bash
node index.js
Open your browser and navigate to:
http://localhost:3000

🛠️ Tech Stack
Backend: Node.js & Express

Templating: Mustache (Mustache-Express)

Database: NeDB (Embedded NoSQL)

Styling: Custom CSS

✨ Features
Course Discovery: A dynamic home page showcasing available yoga courses with real-time session counts and "Next Session" logic.

Advanced Filtering: A dedicated courses list page with server-side filtering by level, type, and drop-in availability, plus a text-based search.

Booking Flow: Integrated booking system for both full courses and individual drop-in sessions.

Pagination: Smooth navigation through course listings using dynamic pagination.

Confirmation System: Post-booking confirmation pages displaying database-generated IDs and booking statuses.

📂 Project Structure
index.js: The application entry point and middleware configuration.

/controllers: Logic for handling requests and rendering views (MVC).

/models: Data access layer and NeDB schemas.

/routes: URL routing for both the Web UI and the JSON API.

/views: Mustache templates and partials (header/footer).

/public: Static assets including CSS and images.

🔧 Technical Improvements & Bug Fixes
During the development process, several critical architectural and syntax issues were resolved to ensure a stable production environment:

Route Shadowing: Fixed an issue where API routes were intercepting Web UI requests by implementing proper route ordering and namespaces.

Data Binding: Resolved a major ID-mapping bug where database _id fields were not correctly passed to Mustache templates, causing 404 errors on form submissions.

HTML Syntax Cleanup: Repaired several mangled Mustache tags (e.g., the infamous "postook" form method) and incomplete anchor tags in the header and footer partials.

UI Formatting: Implemented a custom text-formatting helper to transform database enums (e.g., WEEKEND_WORKSHOP) into human-readable labels.

👤 Demo Account
The application currently uses a demoUser middleware to simulate a logged-in state. This allows for seamless testing of the booking functionality without requiring a full registration flow.
