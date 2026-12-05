# DevOps & AWS Cloud Portfolio

Production-ready React portfolio website configured for automated deployment via GitHub, Jenkins CI/CD, Docker, Nginx, and AWS EC2.

## Architecture Flow
1. **GitHub** — Source control & webhook triggers
2. **Jenkins CI/CD** — Automated Docker image build & container replacement (`Jenkinsfile`)
3. **Docker + Nginx** — Multi-stage build serving optimized static assets on port 80
4. **AWS EC2** — Live cloud hosting

## Quick Local Run
```bash
npm install
npm run dev
```

## Docker Deployment
```bash
docker-compose up --build -d
```
