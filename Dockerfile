FROM node:24-bookworm-slim

WORKDIR /app

# Install runtime system dependencies:
# - ffmpeg: required for live stream transcription and server-side audio decoding
# - ca-certificates: required for outbound HTTPS requests (Gemini, Taygos, Quran/Radio APIs)
RUN apt-get update \
  && apt-get install -y --no-install-recommends ffmpeg ca-certificates \
  && rm -rf /var/lib/apt/lists/*

# Copy package manifests + postinstall prune script first for Docker layer caching
COPY package.json package-lock.json ./
COPY scripts/prune-deps.mjs ./scripts/prune-deps.mjs

# Install full dependencies (devDependencies are required because Vite builds dist/)
RUN npm install --legacy-peer-deps

# Copy application source
COPY . .

# Optional build-time Vite variables (leave VITE_API_BASE_URL empty for same-origin hosting)
ARG VITE_API_BASE_URL=""
ARG VITE_FIREBASE_VAPID_KEY=""
ARG VITE_APP_BUILD_ID=""
ARG VITE_ANDROID_APK_URL="https://github.com/Toptube/Alzahid-/releases/download/android-latest/Al-Zahid-Android.apk"

ENV VITE_API_BASE_URL=${VITE_API_BASE_URL} \
    VITE_FIREBASE_VAPID_KEY=${VITE_FIREBASE_VAPID_KEY} \
    VITE_APP_BUILD_ID=${VITE_APP_BUILD_ID} \
    VITE_ANDROID_APK_URL=${VITE_ANDROID_APK_URL}

# Build production frontend bundle into dist/
RUN npm run build

ENV NODE_ENV=production

EXPOSE 3000

CMD ["node", "server.ts"]
