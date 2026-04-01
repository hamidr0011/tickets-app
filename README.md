# Ticket Home Search Application

A high-performance, full-stack event and movie discovery platform. This project showcases a modern mobile application architecture with a focus on real-time search, scalable backend design, and smooth user experience.

---

## Technical Overview

The Ticket Home Search Application is built using a modern decoupled architecture, ensuring scalability and ease of maintenance. It features a React Native mobile frontend powered by Expo, an Express.js backend for high-speed data processing, and a relational MySQL database for secure data persistence.

### System Architecture

```mermaid
graph TD
    subgraph Mobile Frontend
        A[App.js] --> B[Search Logic & Filter]
        B --> C[Event List Display]
    end

    subgraph Backend API
        D[Express.js Server] --> E[Fetch Events Handler]
        E --> F[SQL Query Process]
    end

    subgraph Database
        G[(MySQL Server)]
    end

    C -- "HTTP Request (JSON)" --> D
    F -- "SQL Result Set" --> G
    G -- "Data Stream" --> F
    D -- "JSON Response" --> C
```

---

## Key Features

- **Real-Time Discovery**: Instant search functionality allowing users to filter events and movies as they type.
- **Responsive Layout**: Optimized for mobile devices with an intuitive, card-based event display.
- **Automated Host Detection**: Sophisticated network logic to automatically detect the local server IP in an Expo environment.
- **Relational Data Management**: Structured storage for event titles, posters, and release dates with an optimized retrieval process.

---

## Technical Stack

### Frontend
- **React Native Framework**: For building high-quality, cross-platform mobile experiences.
- **Expo SDK**: Streamlined development and deployment workflow.
- **React Hooks**: Efficient state management and side-effect handling (useState, useEffect, useMemo).
- **Axios / Fetch API**: Robust asynchronous data fetching.

### Backend
- **Node.js**: Asynchronous event-driven JavaScript runtime for scalable network applications.
- **Express.js**: Fast, unopinionated, minimalist web framework.
- **MySQL2 (Promise)**: High-performance MySQL driver with support for async/await operations.

### Database
- **MySQL**: Industry-standard relational database management system.

---

## Database Schema

The system uses a relational schema designed for optimal event lookup and data integrity.

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | INT | Primary key, auto-incrementing. |
| `title` | VARCHAR(160) | Name of the event or movie. |
| `poster` | TEXT | URL to the promotional image. |
| `release_date` | DATE | Date of release or event schedule. |

---

## Setup and Installation

### Prerequisites

- **Node.js**: Version 16.x or higher.
- **MySQL Server**: (e.g., via XAMPP, Laragon, or standalone).
- **Expo Go App**: To test on physical mobile devices.

### 1. Database Configuration

1. Open your MySQL management tool (e.g., phpMyAdmin).
2. Create a new database named `task_03_ticket_home_search`.
3. Import the schema file located at `backend/schema.sql`.

### 2. Backend Deployment

1. Navigate to the backend directory:
    ```bash
    cd backend
    ```
2. Install the required dependencies:
    ```bash
    npm install
    ```
3. Start the API server:
    ```bash
    npm start
    ```
   *The server will initialize on port 5003.*

### 3. Mobile Frontend Setup

1. Navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2. Install the project dependencies:
    ```bash
    npm install
    ```
3. Launch the development server:
    ```bash
    npx expo start
    ```
4. Use the **Expo Go** application on your physical device to scan the QR code and view the application.

---

## Author Profile

Professional full-stack application developed with a focus on clean code, performance, and best practices in mobile development. This project demonstrates proficiency in bridge communication between mobile frontends and SQL-driven backends.
