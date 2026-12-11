CoTask – Frontend

A Modern, Role-Based Collaborative Task Management System

Welcome to the frontend repository of CoTask, a collaborative task management application designed to improve teamwork, accountability and productivity.

Built with Vue 3, CoTask provides an intuitive and structured user interface that adapts to different organizational roles.

Whether managing users as an administrator, coordinating teams as a supervisor or tracking assigned responsibilities as an employee, CoTask creates a centralized environment for efficient task management.

Key Features

Role-Based User Experience

* Role-specific dashboards and navigation.
* Interfaces tailored to administrators, supervisors and employees.
* Access to application functionality based on user permissions.

Task Management

* Create, view and update tasks.
* Monitor task progress and completion.
* Organized task views and status tracking.

Team Collaboration

* Supervisor-oriented team management interfaces.
* Task assignment and monitoring workflows.
* Structured presentation of team responsibilities.

Activity Tracking

* Activity log interfaces.
* Visibility into task-related activities.
* Improved transparency and accountability.

Modern User Interface

* Clean and intuitive application design.
* Reusable Vue components.
* Tailwind CSS styling.
* Responsive interface development.
* Centralized application state management.

Technology Stack

Technology	Purpose
Vue 3	Frontend framework
JavaScript	Application logic
Composition API	Component development
Vite	Development and build tooling
Pinia	State management
Vue Router	Application navigation
Tailwind CSS	UI styling
Axios	Backend API communication

Project Structure

cotask/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── router/
│   ├── services/
│   ├── stores/
│   ├── views/
│   ├── App.vue
│   └── main.js
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md

Directory Overview

* assets/ – Application assets and styling resources.
* components/ – Reusable Vue interface components.
* router/ – Application routes and navigation configuration.
* services/ – API communication and service logic.
* stores/ – Pinia stores for centralized state management.
* views/ – Application views and user-facing pages.
* App.vue – Root application component.
* main.js – Application entry point.

Getting Started

Prerequisites

* Node.js
* npm
* Git
* A configured and running CoTask backend for full functionality.

Installation

1. Clone the repository

git clone https://github.com/Kabulo-Lushinga/cotask.git

2. Navigate into the project

cd cotask

3. Install dependencies

npm install

4. Start the development server

npm run dev

The Vite development server will provide a local URL, typically:

http://localhost:5173

Open the URL in your browser to access CoTask.

Backend Integration

The frontend communicates with the CoTask backend through Axios-based API services.

The backend handles application data, authentication, task operations and role-based permissions.

For complete functionality, ensure that the backend server and MySQL database are configured and running.

Application Roles

Role	Functionality
Administrator	User administration and task coordination.
Supervisor	Team coordination and task assignment.
Employee	Assigned task management and progress tracking.

Screenshots & Application Preview

Application screenshots will be added to showcase the interface, dashboards and core functionality.

Future Enhancements

* Enhanced mobile responsiveness.
* Real-time notifications.
* Analytics and reporting dashboards.
* Additional collaboration capabilities.
* Continued UI/UX improvements.

Contributing

Contributions and suggestions are welcome.

1. Fork the repository.
2. Create a feature branch:

git checkout -b feature/your-feature

3. Commit your changes:

git commit -m "Add: your feature"

4. Push your branch:

git push origin feature/your-feature

5. Submit a Pull Request.

Author

Kabulo Lushinga

Software Developer | IT Specialist

* LinkedIn: https://www.linkedin.com/in/kabulo-lushinga-1370a6372/
* Email: kabulolushinga@gmail.com

License

This project is licensed under the MIT License.

CoTask – Bringing clarity, accountability and collaboration to the way teams work.

Well-managed teams don’t just work, they flow.
