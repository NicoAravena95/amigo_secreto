# 🔥 Instrucciones para Configurar Firebase

## Paso 1: Crear Proyecto Firebase

1. Ve a **https://console.firebase.google.com/**
2. Haz clic en **"Agregar proyecto"** o **"Add project"**
3. Nombre del proyecto: `amigo-secreto` (o el que prefieras)
4. **Desactiva** Google Analytics (no es necesario)
5. Haz clic en **"Crear proyecto"**
6. Espera a que se cree (toma unos segundos)

## Paso 2: Configurar Realtime Database

1. En el menú izquierdo, busca **"Realtime Database"**
2. Haz clic en **"Crear base de datos"**
3. Ubicación: Selecciona **"United States (us-central1)"** o la más cercana
4. Modo de seguridad: Selecciona **"Empezar en modo de prueba"**
   - Esto permite lectura/escritura por 30 días
   - Puedes cambiar las reglas después
5. Haz clic en **"Habilitar"**

## Paso 3: Obtener Credenciales

1. Haz clic en el ícono de **engranaje ⚙️** en la parte superior izquierda
2. Selecciona **"Configuración del proyecto"**
3. Baja hasta la sección **"Tus aplicaciones"**
4. Haz clic en el ícono **</>** (Web)
5. Nombre de la app: `amigo-secreto-web`
6. **NO** marques "Configurar Firebase Hosting"
7. Haz clic en **"Registrar app"**

Te mostrará un código JavaScript como este:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyB...",
  authDomain: "tu-proyecto.firebaseapp.com",
  databaseURL: "https://tu-proyecto-default-rtdb.firebaseio.com",
  projectId: "tu-proyecto",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};
```

## Paso 4: Copiar Credenciales a tu Proyecto

1. **Copia TODO** el objeto `firebaseConfig` (todo lo que está entre las llaves `{}`)
2. Abre el archivo `index.html`
3. Busca la sección que dice `// TODO: Reemplaza esta configuración...` (línea ~16)
4. Reemplaza el objeto `firebaseConfig` con el tuyo

**ANTES:**
```javascript
const firebaseConfig = {
    apiKey: "TU-API-KEY-AQUI",
    authDomain: "tu-proyecto.firebaseapp.com",
    // ...
};
```

**DESPUÉS:**
```javascript
const firebaseConfig = {
    apiKey: "AIzaSyB...", // Tu API Key real
    authDomain: "tu-proyecto.firebaseapp.com", // Tu dominio real
    databaseURL: "https://tu-proyecto-default-rtdb.firebaseio.com", // Tu URL real
    projectId: "tu-proyecto", // Tu project ID real
    storageBucket: "tu-proyecto.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef123456"
};
```

## Paso 5: Compilar y Probar

```bash
npm run build
npm run serve
```

Abre http://localhost:3000 y prueba agregando regalos. Los datos ahora se guardan en Firebase.

## Paso 6: Configurar Reglas de Seguridad (Opcional pero Recomendado)

1. En Firebase Console, ve a **Realtime Database** → **Reglas**
2. Reemplaza las reglas con esto:

```json
{
  "rules": {
    "participants": {
      ".read": true,
      ".write": true,
      "$participantId": {
        ".validate": "newData.hasChildren(['name', 'wishlist'])",
        "name": {
          ".validate": "newData.isString()"
        },
        "wishlist": {
          ".validate": "newData.hasChildren()"
        }
      }
    }
  }
}
```

3. Haz clic en **"Publicar"**

Esto permite que cualquiera lea y escriba, pero valida la estructura de datos.

## Paso 7: Subir a Internet

Una vez que funcione localmente, sube el proyecto a:

### Opción A: Netlify (Más Fácil)
1. Ve a https://app.netlify.com/drop
2. Arrastra toda la carpeta del proyecto
3. Comparte el link generado

### Opción B: Firebase Hosting (Integrado)
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

## ¡Listo!

Ahora todos en tu familia pueden:
- ✅ Agregar sus regalos deseados desde cualquier dispositivo
- ✅ Ver las listas de los demás en tiempo real
- ✅ Acceder desde teléfonos, tablets o computadoras
- ✅ Los datos se sincronizan automáticamente

## Solución de Problemas

**No se guardan los datos:**
- Verifica que copiaste bien las credenciales de Firebase
- Revisa la consola del navegador (F12) para ver errores
- Asegúrate de que la Realtime Database esté habilitada

**Error de permisos:**
- Verifica que las reglas estén en "modo de prueba" o usa las reglas del Paso 6

**No se actualiza en tiempo real:**
- Refresca la página (F5)
- Verifica tu conexión a internet
