# ShreyVerse - Deployment Guide

This guide covers deploying ShreyVerse to production environments.

## 🚀 Deployment Options

### Option 1: Heroku (Recommended for Beginners)

#### Prerequisites
- Heroku CLI installed: [Download](https://devcenter.heroku.com/articles/heroku-cli)
- GitHub account
- Heroku account

#### Steps

1. **Create Heroku App**
```bash
heroku login
heroku create your-app-name
```

2. **Set Environment Variables**
```bash
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_jwt_secret
heroku config:set SESSION_SECRET=your_session_secret
heroku config:set CLOUDINARY_CLOUD_NAME=your_cloud_name
heroku config:set CLOUDINARY_API_KEY=your_api_key
heroku config:set CLOUDINARY_API_SECRET=your_api_secret
```

3. **Deploy**
```bash
git push heroku main
```

4. **View App**
```bash
heroku open
```

### Option 2: Railway

#### Steps

1. Go to [railway.app](https://railway.app)
2. Click "New Project"
3. Select "Deploy from GitHub"
4. Connect your repository
5. Add MongoDB plugin
6. Add environment variables in Railway dashboard
7. Deploy

### Option 3: AWS / Google Cloud / Azure

These require more configuration. Use their official docs for Node.js deployment.

## 📋 Pre-Deployment Checklist

- [ ] All environment variables set in production
- [ ] `NODE_ENV=production` set
- [ ] Database user created with strong password
- [ ] Cloudinary account has sufficient quota
- [ ] Tested locally with production values
- [ ] Git repository is clean (all changes committed)
- [ ] Package.json build script works: `npm run build`

## 🔐 Production Security

### Environment Variables
- Use strong, randomly generated secrets
- Never commit `.env` to git
- Use platform's secret management (not environment variables for sensitive data on some platforms)
- Rotate secrets periodically

### Database
- Use MongoDB Atlas production tier for better performance
- Enable IP whitelist to only your server
- Regular backups enabled
- Use strong database user passwords

### HTTPS
- Most platforms automatically provide HTTPS
- Ensure SSL/TLS is enabled
- Update API calls if using different domain

### CORS
If frontend and backend are on different domains, update CORS settings:

Edit `server/index.ts`:
```typescript
app.use(cors({
  origin: ['https://yourdomain.com', 'https://www.yourdomain.com'],
  credentials: true
}));
```

## 📊 Monitoring

### Logs
- Check platform's log viewer
- Monitor for errors and warnings
- Set up log aggregation (optional)

### Performance
- Monitor database performance
- Check response times
- Monitor error rates

### Uptime
- Enable uptime monitoring
- Set up alerts for downtime
- Use health check endpoints

## 🔄 Continuous Deployment

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{secrets.HEROKU_API_KEY}}
          heroku_app_name: "your-app-name"
          heroku_email: "your-email@example.com"
```

## 🆘 Deployment Troubleshooting

### Build Fails
- Check Node version matches local
- Verify all dependencies are in package.json
- Check for build errors: `npm run build` locally

### App Crashes on Start
- Check environment variables are all set
- Check MongoDB connection string
- Review logs for error messages

### Slow Performance
- Check MongoDB indexes
- Optimize database queries
- Consider upgrading plan

### File Upload Issues
- Verify Cloudinary credentials
- Check file size limits
- Monitor Cloudinary quota

## 📈 Scaling

As your app grows:

1. **Database**: Upgrade MongoDB Atlas tier
2. **CDN**: Add CloudFront or similar for static files
3. **Caching**: Add Redis for session caching
4. **Load Balancing**: Use platform's load balancer
5. **Monitoring**: Set up comprehensive monitoring

## 🔄 Rolling Back

Each platform has rollback features:
- **Heroku**: `heroku releases:rollback v123`
- **Railway**: Redeploy from previous commit
- **Vercel**: Rollback from deployment history

## 📞 Support

For deployment issues:
1. Check platform's documentation
2. Review error logs carefully
3. Check MongoDB/Cloudinary status pages
4. Ask on platform's community forums
