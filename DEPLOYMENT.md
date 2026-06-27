# Deployment Guide for EduSystem

## Production Deployment

### Option 1: Docker & Docker Compose (Recommended)

1. **Prepare your server**
   ```bash
   # Install Docker and Docker Compose
   curl -fsSL https://get.docker.com -o get-docker.sh
   sudo sh get-docker.sh
   sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
   sudo chmod +x /usr/local/bin/docker-compose
   ```

2. **Clone repository and set up**
   ```bash
   git clone https://github.com/hillarylweya-cpu/edusystem.git
   cd edusystem
   cp .env.example .env
   # Edit .env with production values
   nano .env
   ```

3. **Update production environment**
   ```env
   NODE_ENV=production
   JWT_SECRET=generate-a-strong-random-string
   CORS_ORIGIN=https://yourdomain.com
   DB_PASSWORD=generate-a-strong-random-password
   ```

4. **Start services**
   ```bash
   docker-compose -f docker-compose.yml up -d
   
   # Initialize database
   docker-compose exec backend node -e "require('./src/config/init-db.js')().then(() => process.exit(0))"
   ```

5. **Set up reverse proxy (Nginx)**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }

       location /api {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Host $host;
       }
   }
   ```

### Option 2: Heroku Deployment

1. **Install Heroku CLI**
   ```bash
   curl https://cli-assets.heroku.com/install.sh | sh
   ```

2. **Login and create app**
   ```bash
   heroku login
   heroku create your-app-name
   ```

3. **Add buildpacks**
   ```bash
   heroku buildpacks:add heroku/nodejs
   heroku buildpacks:add heroku/python
   ```

4. **Add PostgreSQL**
   ```bash
   heroku addons:create heroku-postgresql:standard-0
   ```

5. **Set environment variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
   heroku config:set CORS_ORIGIN=https://your-app-name.herokuapp.com
   ```

6. **Deploy**
   ```bash
   git push heroku main
   heroku run "node -e \"require('./backend/src/config/init-db.js')().then(() => process.exit(0))\""
   ```

### Option 3: DigitalOcean App Platform

1. **Push to GitHub**
   ```bash
   git push origin main
   ```

2. **Create app on DigitalOcean**
   - Go to DigitalOcean App Platform
   - Connect your GitHub repository
   - Configure build and run commands
   - Add environment variables
   - Create managed database

3. **Build and Deploy**
   - DigitalOcean will automatically build and deploy

### Option 4: AWS (EC2 + RDS)

1. **Launch EC2 Instance**
   - Ubuntu 22.04 LTS
   - t3.micro or larger
   - Configure security groups

2. **Install dependencies**
   ```bash
   sudo apt update && sudo apt upgrade -y
   curl -fsSL https://get.docker.com -o get-docker.sh
   sudo sh get-docker.sh
   ```

3. **Create RDS PostgreSQL Database**
   - Configure in AWS RDS console
   - Note endpoint, username, password

4. **Deploy application**
   ```bash
   git clone https://github.com/hillarylweya-cpu/edusystem.git
   cd edusystem
   # Edit .env with RDS endpoint
   docker-compose up -d
   ```

## SSL/TLS Setup (Let's Encrypt)

```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --standalone -d yourdomain.com

# Update Nginx config with SSL
sudo nano /etc/nginx/sites-available/edusystem

# Restart Nginx
sudo systemctl restart nginx
```

## Monitoring & Maintenance

### Monitor Logs
```bash
# Docker logs
docker-compose logs -f backend
docker-compose logs -f frontend

# System logs
sudo journalctl -u docker -f
```

### Backup Database
```bash
# Backup
docker-compose exec postgres pg_dump -U postgres edusystem > backup.sql

# Restore
cat backup.sql | docker-compose exec -T postgres psql -U postgres edusystem
```

### Update Application
```bash
# Pull latest changes
git pull origin main

# Rebuild and restart
docker-compose down
docker-compose up -d --build
```

## Performance Optimization

### Database Optimization
```sql
-- Create indexes for frequently queried columns
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_courses_teacher ON courses(teacher_id);
CREATE INDEX idx_enrollments_student ON course_enrollments(student_id);
CREATE INDEX idx_attendance_date ON attendance(attendance_date);
```

### Caching (Redis)
Consider adding Redis for session management and caching.

### Load Balancing
Use Nginx or AWS Load Balancer for multiple instances.

## Security Checklist

- [ ] Change default database passwords
- [ ] Generate strong JWT secret
- [ ] Enable HTTPS/SSL
- [ ] Configure firewall rules
- [ ] Enable database backups
- [ ] Set up log monitoring
- [ ] Enable rate limiting
- [ ] Configure CORS properly
- [ ] Use environment variables for secrets
- [ ] Regular security updates

## Troubleshooting

### Application Won't Start
```bash
# Check logs
docker-compose logs backend

# Verify database connection
docker-compose exec backend npm run test
```

### High Memory Usage
```bash
# Check memory
docker stats

# Restart services
docker-compose restart
```

### Database Connection Issues
```bash
# Check database status
docker-compose ps

# Restart database
docker-compose restart postgres
```

## Support

For deployment issues, contact: hillarylweya@gmail.com
