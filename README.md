# 🇪🇨 La Tri App — Splash Screen y Pantalla de Inicio

## 📱 Descripción

Aplicación móvil desarrollada con **React Native + Expo** que presenta una pantalla de bienvenida animada y una pantalla principal dedicada a la **Selección Ecuatoriana de Fútbol (La Tri)**. Incluye información del equipo, jugadores destacados con fotos y los colores oficiales de la FEF.

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Versión |
|---|---|
| React Native | Latest |
| Expo SDK | 56 (Latest) |
| Expo Router | v3+ |
| Node.js / npm | Requerido |
| Visual Studio Code | Editor principal |
| Expo Go | Pruebas en dispositivo físico |

---

## 🚀 Instalación y ejecución

### 1. Crear el proyecto

```bash
npx create-expo-app@latest
```

Durante la creación se configuraron los siguientes valores:
- **Nombre de la app:** `miprimerApp`
- **SDK de Expo:** Latest (SDK 56)

### 2. Navegar al proyecto y abrir en VS Code

```bash
cd miprimerApp
code .
```

### 3. Iniciar el servidor de desarrollo

```bash
npx expo start
```

Expo generará un código QR. Escanéalo con la app **Expo Go** instalada en tu dispositivo para ver la aplicación en tiempo real.

---

## 📄 Descripción de archivos principales

### `SplashScreen.js` — `src/screens/`

Pantalla de bienvenida animada que se muestra al iniciar la app. Utiliza `Animated` de React Native para ejecutar tres animaciones en paralelo al cargar:

- **Fade in** del logo de la FEF (`fadeAnim`)
- **Spring scale** del escudo (`scaleAnim`)
- **Slide up** del texto (`slideAnim`)

Una vez completadas las animaciones, llama a `onFinish()` para navegar automáticamente a la pantalla principal.

### `HomeScreen.js` — `src/screens/`

Pantalla principal con scroll que muestra:

- **Encabezado** con logo y nombre "LA TRI"
- **Datos del equipo:** apodo, fundación, confederación, entrenador, estadio, ciudad y mundiales disputados
- **Jugadores Destacados:** tarjetas con foto real, nombre, posición, dorsal y club actual
- **Colores Oficiales:** paleta visual con Amarillo, Azul y Rojo

**Jugadores incluidos:**

| Nombre | Posición | Dorsal | Club |
|---|---|---|---|
| Enner Valencia | Delantero | #13 | CF Pachuca |
| Moisés Caicedo | Mediocampista | #10 | Chelsea FC |
| Piero Hincapié | Defensa Central | #3 | Arminia FC |
| Willian Pacho | Defensa Central | #6 | PSG |
| Alexander Domínguez | Portero | #1 | LDU Quito |

### `index.tsx` — `src/app/`

Archivo de entrada de Expo Router. Maneja la lógica de navegación: muestra el `SplashScreen` primero y, al finalizar la animación, renderiza el `HomeScreen`.

### `_layout.tsx` — `src/app/`

Configuración del layout global. Oculta el header nativo de Expo Router para mantener una experiencia visual limpia y personalizada.

---

## 🎨 Paleta de colores

| Color | Hex | Uso |
|---|---|---|
| Amarillo | `#FFD100` | Color primario de La Tri |
| Azul | `#003DA5` | Color secundario |
| Rojo | `#EF3340` | Color de acento |

---

## 📸 Fuentes de imágenes

Las fotos de los jugadores provienen de **Wikipedia Commons** bajo dominio público o licencia libre.

---

## 📌 Notas

- El proyecto usa la carpeta `src/app/` como directorio raíz para Expo Router.
- Las animaciones de la splash screen utilizan `useNativeDriver: true` para mejor rendimiento.
- Se recomienda tener instalado **Expo Go** en el dispositivo físico para pruebas rápidas sin necesidad de build nativo.