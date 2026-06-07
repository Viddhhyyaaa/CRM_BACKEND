Fastor CRM Backend

A backend system built for Fastor’s Customer Relationship Management (CRM) platform.
Developed as part of the Fastor Final Round Node.js Developer Assignment.

Overview

This project implements a RESTful API for managing enquiries and employee accounts within a CRM system.
Each employee can register, log in, view public enquiries, and claim leads assigned to them.

Features Implemented

Employee Authentication

Register and Login APIs with JWT authentication.

Each employee gets a unique CRM account.

Public Enquiry Form

Endpoint to submit enquiries accessible publicly (no login required).

Stores Name, Email, and Message of prospective clients.

Enquiry Management

Employees can view all public (unclaimed) enquiries.

Claim a specific enquiry to make it private.

Fetch all enquiries claimed by the logged-in employee.

Security & Validation

JWT token-based route protection.

Input validation and structured error handling.

Tech Stack
Component	            Technology
Runtime	                Node.js
Framework	            Express.js
Database	            MongoDB
Authentication	        JWT (JSON Web Token)
Environment Variables	dotenv
Server Monitor	        nodemon

API Endpoints
Authentication Routes
Method	Endpoint	         Description
POST	/api/auth/register	 Register a new employee
POST	/api/auth/login	     Login employee and get JWT token
Enquiry Routes
Method	   Endpoint	              Description
POST	 /api/enquiries	          Public form to submit enquiry (no auth)
GET	    /api/enquiries	          Get all public/unclaimed enquiries (requires login)
PUT	   /api/enquiries/:id	      Claim an enquiry (requires login)

![alt text](image.png)
Example Flow

Register or Login an employee → get JWT token.
Submit enquiry via /api/enquiries (no token required).
Fetch all unclaimed enquiries via /api/enquiries (use token).
Claim a lead using /api/enquiries/:id (use token).

Author

Vidhya Rai
📧 raividhya1201@gmail.com