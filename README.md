**DevOps Makeup Artist Web Application**

---

### **Overview**

This project is a full-stack web application designed for a **Makeup Artist Booking System**, built with a React frontend, Node.js backend, and MongoDB database. It enables users to browse services, view details, and book appointments online.

The project demonstrates **end-to-end CI/CD deployment** using **Docker**, **Azure Container Apps**, and **DevOps practices** for scalable cloud-based deployment.

---

### **Key Features**

* 🖥️ **Frontend:** React-based responsive UI for users to explore services and book appointments.
* ⚙️ **Backend:** RESTful API built with Express.js and Node.js for managing bookings.
* 🗄️ **Database:** MongoDB for storing appointment and user data.
* ☁️ **Cloud Deployment:** Azure Container Apps for managed scaling and easy updates.
* 🧩 **Containerization:** Docker used for both frontend and backend services.
* 🔄 **Environment Management:** `.env` files used to store and configure secrets and API URLs.

---

### **Architecture**

* **Frontend:** React → Axios → Calls Backend API
* **Backend:** Express.js → MongoDB → Handles appointments
* **Deployment:** Docker → Azure Container Apps
* **Communication:** HTTPS using environment-configured URLs

---

### **Technology Stack**

| Component        | Technology Used                        |
| ---------------- | -------------------------------------- |
| Frontend         | React.js, Axios, CSS Modules           |
| Backend          | Node.js, Express.js                    |
| Database         | MongoDB Atlas                          |
| Cloud Platform   | Microsoft Azure                        |
| Containerization | Docker                                 |
| Version Control  | Git & GitHub                           |
| DevOps           | CI/CD Pipelines, Environment Variables |

---

### **Deployment Steps (High-Level)**

1. **Build Docker Images**

   * Build frontend and backend images using Docker.
2. **Push to Container Registry**

   * Push both images to Azure Container Registry (ACR).
3. **Deploy to Azure Container Apps**

   * Create Azure Resource Group.
   * Deploy both services via `az containerapp create`.
4. **Set Environment Variables**

   * Configure `REACT_APP_API_URL` for frontend.
   * Configure `CORS_ORIGIN` and `MONGO_URI` for backend.
5. **Enable Ingress**

   * Enable external ingress for frontend and backend apps.
6. **Validate**

   * Verify connectivity and CORS policy.
   * Test appointment booking functionality.

---

### **Azure Services Used**

* **Azure Container Apps** – For hosting and managing containerized frontend and backend.
* **Azure Container Registry (ACR)** – For storing and managing Docker images.
* **Azure Monitor / Logs** – For application health monitoring and debugging.
* **Azure Resource Groups** – For resource organization and lifecycle management.

---

### **Environment Variables**

### **Deliverables**

* **GitHub Repository Link**
* **Docker Images** (Frontend and Backend)
* **Azure Deployment URLs**
* **Demo Video (5–10 minutes)**

  * Explaining project architecture, deployment flow, and live demo of functionality.

---

### **Evaluation Criteria**

| Area                  | Description                             |
| --------------------- | --------------------------------------- |
| Project Functionality | Working booking flow and API responses  |
| DevOps Practices      | Docker, ACR, Azure Container Apps usage |
| Cloud Configuration   | Environment setup and scaling           |
| Documentation         | Proper README and structured files      |
| Presentation          | Demo video clarity and completeness     |
