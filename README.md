# 🚀 Node.js Application – Dockerized with CI/CD on AWS EC2

This project is a **Node.js login application** that is fully Dockerized and automatically deployed to an **AWS EC2** instance using **GitHub Actions**. The application is accessible through **Nginx** as a reverse proxy.

---

## 🛠️ Tech Stack

- **Node.js** – Simple web application using Express
- **Docker** – Containerization platform for building and running the app
- **GitHub Actions** – CI/CD pipeline for automated build and deployment
- **AWS EC2** – Hosting the Docker container on a cloud server
- **Nginx** – Reverse proxy to route HTTP traffic to the application

---

## ✅ A. Setup Instructions

### 1. 📦 Clone the Git Repository
git clone https://github.com/AddWebSolution/poc-node-login-app.git
cd poc-node-login-app

### 2. 🐳 Build Docker Image
Build the Docker image from the project source

### 3. 🔐 Docker Login
Log in to Docker Hub to enable image pushing

### 4. 🚀 Push Image to Docker Hub
Tag and push the image to your Docker Hub account

### 5. ☁️ Launch EC2 Instance
Provision an EC2 instance (Ubuntu recommended) and configure security group to allow:

- Port 22 – SSH access
- Port 80 – HTTP (for Nginx)
- Port 443 – HTTPS (optional)
- Port 3000 – Node.js app (can be internal)
- SSH into the EC2 instance:
   --> ssh -i your-key.pem ubuntu@your-ec2-public-ip
   
### 6. 🔄 Configure Nginx as Reverse Proxy
- Update your Nginx config (/etc/nginx/sites-available/default) to forward traffic to your Node.js container:
- Restart Nginx

---
### 🎯 Project Goals

✅ Automatically build and push Docker images to Docker Hub on code push (to prd branch)

✅ Deploy the container to an EC2 instance using GitHub Actions and SSH

✅ Serve the application using Nginx as a reverse proxy

--- 
### 🔄 GitHub Actions Workflow
The CI/CD pipeline (.github/workflows/action.yml) performs the following steps:

1. Checks out the repository
2. SSH into EC2
3. Pulls the latest code from Git
4. Builds and pushes the Docker image to Docker Hub
5. Stops and removes old containers/images
6. Deploys the new container
7. Displays currently running containers

