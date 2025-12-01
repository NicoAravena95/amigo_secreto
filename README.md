# 🎄 Amigo Secreto - Navidad 2025 🎁

Aplicación web para organizar el amigo secreto familiar, donde cada participante puede crear su lista de regalos deseados y ver las listas de los demás.

## Características

- ✨ Interfaz amigable con diseño navideño
- 👥 Selección de participantes
- 📝 Crear y editar lista de regalos personal
- 👀 Ver las listas de regalos de otros participantes
- 💾 Almacenamiento local (los datos persisten en el navegador)

## Personalización

Puedes modificar los nombres de los participantes editando el array `FAMILY_MEMBERS` en [app.ts](app.ts):

```typescript
const FAMILY_MEMBERS = [
    "Mamá",
    "Papá",
    "Hermano",
    "Hermana",
    "Abuela",
    "Abuelo",
    "Tío",
    "Tía"
];
```

## Instrucciones de uso

### Opción 1: Uso directo (sin compilar TypeScript)

1. Abre [index.html](index.html) directamente en tu navegador
2. Selecciona tu nombre
3. Agrega tus regalos deseados
4. Ve las listas de los demás

### Opción 2: Compilar TypeScript

1. Instala las dependencias:
```bash
npm install
```

2. Compila el TypeScript:
```bash
npm run build
```

3. Abre [index.html](index.html) en tu navegador o usa un servidor local:
```bash
npm run serve
```

## Cómo compartir la aplicación

### Opción 1: GitHub Pages (Gratis)
1. Sube los archivos a un repositorio de GitHub
2. Activa GitHub Pages en la configuración del repositorio
3. Comparte el enlace generado

### Opción 2: Netlify (Gratis)
1. Arrastra la carpeta del proyecto a netlify.com/drop
2. Comparte el enlace generado

### Opción 3: Vercel (Gratis)
1. Instala Vercel CLI: `npm i -g vercel`
2. Ejecuta: `vercel`
3. Comparte el enlace generado

## Tecnologías

- TypeScript
- Tailwind CSS
- LocalStorage API
