# Raju Kumar – Portfolio

Professional portfolio built with React + Vite.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
```bash
cp .env.example .env
```
Then edit `.env` and add your Web3Forms access key:
- Get it free at https://web3forms.com
- Replace `your_web3forms_access_key_here` with your actual key

```
VITE_WEB3FORMS_ACCESS_KEY=your_actual_key_here
```

3. Run locally:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Deploy to Vercel

1. Push this folder to a GitHub repository
2. Go to https://vercel.com and import the repo
3. In Vercel project settings → Environment Variables, add:
   - `VITE_WEB3FORMS_ACCESS_KEY` = your web3forms key
4. Deploy!

The `vercel.json` is already configured for React Router support.

## Web3Forms Setup

1. Visit https://web3forms.com
2. Enter your email (rajusinghd0001@gmail.com)
3. You'll receive an access key via email
4. Add it to `.env` and to Vercel environment variables

Contact form messages will be delivered directly to your Gmail inbox.
