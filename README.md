# 🚀 Node.js Application Deployment using GitLab CI/CD on AWS EC2

This project is a Node.js login application that is automatically deployed to an AWS EC2 instance using GitLab CI/CD.
The application runs using PM2 and is accessible through Nginx as a reverse proxy.

## 🛠️ Tech Stack

Node.js – Simple web application using Express
GitLab – Source code repository
GitLab CI/CD – CI/CD pipeline for automated deployment
AWS EC2 – Hosting the Node.js application on a cloud server
PM2 – Process manager for running Node.js applications
Nginx – Reverse proxy to route HTTP traffic to the application

## A. Setup Instructions
### 1. 📦 Clone the Git Repository

git clone <your-gitlab-repo-ssh-or-https-url>
cd node-application-addweb
Example (SSH): git clone git@gitlab.com:<group>/<repo>.git

### 2. ☁️ Launch EC2 Instance

Provision an EC2 instance (Ubuntu recommended) and configure security group to allow:
Port 22 – SSH access
Port 80 – HTTP (for Nginx)
Port 443 – HTTPS (optional)
Port 3000 – Node.js app (can be internal)
SSH into the EC2 instance:
ssh -i your-key.pem ubuntu@your-ec2-public-ip

### 3. 🔄 Configure Nginx as Reverse Proxy

Update your Nginx config (/etc/nginx/sites-available/default) to forward traffic to your Node.js application (running via PM2 on port 3000).
Then restart Nginx:
sudo systemctl restart nginx

### 🎯 Project Goals

✅ Automated deployment on push to prd branch
✅ Secure deployment using SSH
✅ Process management with PM2
✅ Application served through Nginx

### 🔄 GitLab CI/CD Workflow

The CI/CD pipeline performs the following actions:
Triggers on push to prd branch
Connects to EC2 via SSH
Pulls latest code from GitLab
Installs production dependencies
Restarts the application using PM2
Completes deployment
