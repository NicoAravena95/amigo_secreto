#!/bin/bash

# Script de build para Netlify - Reemplaza placeholders con variables de entorno

echo "Reemplazando variables de entorno en firebase-config.js..."

# Reemplazar placeholders en firebase-config.js
sed -i "s|%%FIREBASE_API_KEY%%|${FIREBASE_API_KEY}|g" firebase-config.js
sed -i "s|%%FIREBASE_AUTH_DOMAIN%%|${FIREBASE_AUTH_DOMAIN}|g" firebase-config.js
sed -i "s|%%FIREBASE_DATABASE_URL%%|${FIREBASE_DATABASE_URL}|g" firebase-config.js
sed -i "s|%%FIREBASE_PROJECT_ID%%|${FIREBASE_PROJECT_ID}|g" firebase-config.js
sed -i "s|%%FIREBASE_STORAGE_BUCKET%%|${FIREBASE_STORAGE_BUCKET}|g" firebase-config.js
sed -i "s|%%FIREBASE_MESSAGING_SENDER_ID%%|${FIREBASE_MESSAGING_SENDER_ID}|g" firebase-config.js
sed -i "s|%%FIREBASE_APP_ID%%|${FIREBASE_APP_ID}|g" firebase-config.js

echo "✅ Variables reemplazadas correctamente"
