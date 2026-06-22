1. Go to cPanel → Node.js App
2. Create new application:
   - Node.js version: 18+
   - Application root: secureid-api
   - Application URL: yourdomain.com/api
   - Application startup file: server.js

3. In cPanel → Node.js App → Environment Variables:
   Add: ANTHROPIC_API_KEY = sk-ant-your-key-here

4. Upload React build to public_html via File Manager

5. In Node.js App panel → Run NPM Install

6. Click START APPLICATION
