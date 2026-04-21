# Mini Service Booking App

A full-stack service booking app with a React Native Expo frontend and an Express backend using a JSON-file database.

## Project Structure

```text
mini-service-booking-app/
  backend/
  frontend/
  README.md
```

## Prerequisites

- Node.js 20.19.4 or newer
- npm
- Expo Go app for iOS or Android
- Android Studio only if using `expo run:android`

## Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

The backend runs on `http://localhost:5000` by default.

Available endpoints:

- `GET /api/bookings`
- `POST /api/bookings`

## Frontend Setup

```bash
cd frontend
cp .env.example .env
npm install
npm start
```

Set `EXPO_PUBLIC_API_URL` in `frontend/.env`.

For Android Emulator:

```env
EXPO_PUBLIC_API_URL=http://10.0.2.2:5000/api
```

For Expo Go on a physical phone, use your computer LAN IP:

```env
EXPO_PUBLIC_API_URL=http://YOUR_LAN_IP:5000/api
```

## Run Frontend

```bash
cd frontend
npm start
```

Then scan the QR code with Expo Go.

## Run Backend

```bash
cd backend
npm run dev
```

## Deploy Backend on Render

1. Create a new Web Service on Render.
2. Connect the GitHub repository.
3. Set Root Directory to `backend`.
4. Set Build Command:

```bash
npm install
```

5. Set Start Command:

```bash
npm start
```

6. Add environment variables:

```env
PORT=10000
CORS_ORIGIN=*
```

7. Deploy and copy the Render service URL.
8. Set frontend `EXPO_PUBLIC_API_URL` to:

```env
EXPO_PUBLIC_API_URL=https://YOUR_RENDER_SERVICE.onrender.com/api
```

## Build APK with Expo

Install EAS CLI:

```bash
npm install -g eas-cli
```

Prebuild native Android project:

```bash
cd frontend
npm run prebuild
```

Run locally on Android:

```bash
npm run android
```

Build APK with EAS:

```bash
cd frontend
eas build -p android --profile preview
```

## Quality Checks

Backend:

```bash
cd backend
npm run check
```

Frontend:

```bash
cd frontend
npm run typecheck
```
