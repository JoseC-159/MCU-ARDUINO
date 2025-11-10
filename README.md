# Introducción y guía de uso del proyecto

Este es un proyecto llamado MCU-ARDUINO, el cual consiste en una aplicación móvil hecha con tecnologías React y EXPO. En esta guía se detalla una breve explicación de qué consiste, cuáles son los objetivos principales y cómo interactuar con el proyecto.

# ¿Qué es MCU?

MCU es un proyecto que mezcla la informática y la electromecánica en una solución innovadora cuyo principal foco es proveer a aquellos usuarios que poseen autos "joyitas" a potenciar aún más la practicidad de sus vehículos. 
Lograr esto es posible gracias al uso de electrónica y una placa de arduino que permite la comunicación efectiva entre la app y el vehículo, abriendo paso a una gama de usos prácticos.

# Planificación del proyecto

Este proyecto está pensado para ser desarrollado como una aplicación móvil (del lado de la parte de programación) funcional a la que los usuarios puedan acceder y mediante la cual, interactuar con su vehículo. Para poder hacer esto posible, el auto debe ser sometido previamente a una fase de mantenimiento en la cual poder instalar correctamente el componente clave que permita el envío y recepción de datos y señales, permitiendo así una comunicación con la app.

Dentro de las funcionalidades destacables pensadas para la App:
 - Control y gestión de funcionalidades del auto (P.Ej: Encendido de la Radio, bloqueo de puertas, control de las ventanas, etc.).
 - Revisión de estado de los componentes en tiempo real. Esto permite saber al usuario cuándo es conveniente hacer mantención, revisión, cambio o ajuste de un componente de su vehículo, como bien puede ser las bujías, los frenos, e incluso el cambio de aceite, basado en sensores integrados y/o recomendaciones provenientes de los manuales oficiales para cada marca y modelo de auto registrados.
 - Control de las sesiones del usuario y de sus autos registrados en la App.

## Guía de uso (FASE DE PRUEBAS)

 Debido a que el proyecto se encuentra aún en desarrollo, la única forma de acceder a la app por ahora es a través de un IDE. Esta pequeña guía pretende servir como una serie de instrucciones para comprender cómo acceder.

 **REQUISITOS:** 
   - **Node.js** (versión 18 o superior)
   - **npm** o **yarn**
   - **Expo Go** instalado en tu dispositivo móvil
   - Cuenta en [Expo](https://expo.dev/) (opcional, para más funciones)

### 📱 Método 1: Expo Go (Recomendado para desarrollo)

1. Install dependencies
 - Accede a un IDE de preferencia.
 - Desde la carpeta base del proyecto:

   ```bash/PowerShell
   npm install

   # O

   yarn install
   ```

2. Start the app
 - Desde la carpeta base del proyecto:

   ```bash/PowerShell
   npx expo start

   # O

   npm start
   ```

3. Emparejar la app con el proyecto
- Desde el dispositivo en el cual tienes la app Expo Go, **escanea el código QR** o **Copia la dirección IP** que se encuentran en la terminal una vez completado el paso 2.

### 💻 Método 2: Emuladores (Android/iOS)
 - Desde la carpeta base del proyecto:

   ```bash/PowerShell
   # Para Android
   npx expo start --android

   # Para iOS (solo macOS)
   npx expo start --ios
   ```

### 🔧 Método 3: Desde WebStorm/IDEs
1) Abre el proyecto en WebStorm

2) Ejecuta el script start desde la pestaña de npm

3) Usa la integración de Expo en WebStorm o escanea el QR manualmente

### 🌐 Método 4: Web Browser (vía Expo)

```Bash/PowerShell
npx expo start --web
```

## 📋 Comandos Útiles

```bash/PowerShell
# Instalar una nueva dependencia
npx expo install [package-name]

# Limpiar cache (si hay problemas)
npx expo start --clear

# Construir para producción
npx expo build:android
npx expo build:ios
```

## 🛠️ Estructura del Proyecto
```text
MCU-ARDUINO/
├── app/                 # Pantallas principales (Expo Router)
├── components/          # Componentes reutilizables
├── hooks/              # Custom hooks
├── contexts/           # Context providers
├── navigation/         # Configuración de navegación
└── assets/            # Imágenes e íconos
```

## ⚠️ Notas Importantes
- Estado del proyecto: 🚧 En desarrollo activo
- Plataforma objetivo: Android e iOS
- Backend: Actualmente usando datos mock, integración con Firebase en progreso
- Arduino: Compatible con módulos Bluetooth BLE y WiFi

```
MCU-ARDUINO
├─ .cursor
│  └─ mcp.json
├─ app
│  ├─ AboutScreen.tsx
│  ├─ MainMenuScreen.tsx
│  ├─ src
│  │  ├─ About
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ Login
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ MainMenu
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ MCUconfig
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ Register
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  └─ StatusMenu
│  │     ├─ index.tsx
│  │     └─ styles.ts
│  ├─ StatusMenuScreen.tsx
│  └─ _layout.tsx
├─ app.json
├─ assets
│  ├─ ExampleImages
│  │  ├─ android-icon-background.png
│  │  ├─ android-icon-foreground.png
│  │  ├─ android-icon-monochrome.png
│  │  ├─ favicon.png
│  │  ├─ icon.png
│  │  ├─ mcu-icon.png
│  │  ├─ partial-react-logo.png
│  │  ├─ react-logo.png
│  │  ├─ react-logo@2x.png
│  │  ├─ react-logo@3x.png
│  │  └─ splash-icon.png
│  └─ icons
│     ├─ ac.png
│     ├─ doors.png
│     ├─ engine.png
│     ├─ home.png
│     ├─ lights.png
│     ├─ menu.png
│     ├─ notifications.png
│     ├─ Radio.jpg
│     ├─ Radio.png
│     ├─ status.png
│     └─ windows.png
├─ components
│  ├─ arduino
│  │  ├─ Controlbutton
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  └─ MaintenanceProgressBar
│  │     └─ index.tsx
│  ├─ Connection
│  │  ├─ BluetoothConnection.tsx
│  │  ├─ ConnectionMethodModal.tsx
│  │  ├─ connectionStatus.tsx
│  │  ├─ DeviceManagementModal.tsx
│  │  ├─ styles.ts
│  │  ├─ WifiConnection.tsx
│  │  └─ WifiStyles.ts
│  └─ layout
│     ├─ BottomBar
│     │  ├─ index.tsx
│     │  └─ styles.ts
│     ├─ MenuBar
│     │  ├─ index.tsx
│     │  └─ styles.ts
│     ├─ notifications
│     │  ├─ NotificationBadge
│     │  │  ├─ index.tsx
│     │  │  └─ styles.ts
│     │  └─ NotificationCenter
│     │     ├─ index.tsx
│     │     └─ styles.ts
│     ├─ RootLayout.tsx
│     └─ TopBar
│        ├─ index.tsx
│        └─ styles.ts
├─ config
│  └─ firebase.ts
├─ constants
│  ├─ styles.ts
│  └─ theme.ts
├─ contexts
│  ├─ AuthContext.tsx
│  ├─ BluetoothContext.tsx
│  └─ NotificationContext.tsx
├─ eslint.config.js
├─ hooks
│  ├─ useAuth.ts
│  ├─ useBluetooth.ts
│  ├─ useBluetoothTest.ts
│  ├─ useConnectionManager.ts
│  ├─ useNotification.ts
│  ├─ useVehicleData.ts
│  └─ useWifi.ts
├─ navigation
│  └─ AppNavigator.tsx
├─ package-lock.json
├─ package.json
├─ README.md
└─ tsconfig.json

```
```
MCU-ARDUINO
├─ .cursor
│  └─ mcp.json
├─ .firebaserc
├─ app
│  ├─ AboutScreen.tsx
│  ├─ MainMenuScreen.tsx
│  ├─ ProfileScreen.tsx
│  ├─ src
│  │  ├─ About
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ Login
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ MainMenu
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ Profile
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ Register
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  └─ StatusMenu
│  │     ├─ index.tsx
│  │     └─ styles.ts
│  ├─ StatusMenuScreen.tsx
│  └─ _layout.tsx
├─ app.json
├─ assets
│  ├─ ExampleImages
│  │  ├─ android-icon-background.png
│  │  ├─ android-icon-foreground.png
│  │  ├─ android-icon-monochrome.png
│  │  ├─ favicon.png
│  │  ├─ icon.png
│  │  ├─ mcu-icon.png
│  │  ├─ partial-react-logo.png
│  │  ├─ react-logo.png
│  │  ├─ react-logo@2x.png
│  │  ├─ react-logo@3x.png
│  │  └─ splash-icon.png
│  └─ icons
│     ├─ ac.png
│     ├─ auto-icon.png
│     ├─ doors.png
│     ├─ engine.png
│     ├─ home.png
│     ├─ lights.png
│     ├─ menu.png
│     ├─ notifications.png
│     ├─ Radio.jpg
│     ├─ Radio.png
│     ├─ status.png
│     ├─ user-icon.png
│     └─ windows.png
├─ components
│  ├─ arduino
│  │  ├─ Controlbutton
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  └─ MaintenanceProgressBar
│  │     └─ index.tsx
│  ├─ Connection
│  │  ├─ BluetoothConnection.tsx
│  │  ├─ ConnectionMethodModal.tsx
│  │  ├─ connectionStatus.tsx
│  │  ├─ DeviceManagementModal.tsx
│  │  ├─ styles.ts
│  │  ├─ WifiConnection.tsx
│  │  └─ WifiStyles.ts
│  ├─ layout
│  │  ├─ BottomBar
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ MenuBar
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ notifications
│  │  │  ├─ NotificationBadge
│  │  │  │  ├─ index.tsx
│  │  │  │  └─ styles.ts
│  │  │  └─ NotificationCenter
│  │  │     ├─ index.tsx
│  │  │     └─ styles.ts
│  │  ├─ RootLayout.tsx
│  │  └─ TopBar
│  │     ├─ index.tsx
│  │     └─ styles.ts
│  └─ Profile
│     ├─ AddVehicleModal.tsx
│     ├─ AssociateModuleModal.tsx
│     ├─ modalStyles.ts
│     ├─ VehicleCard.tsx
│     └─ vehicleCardStyles.ts
├─ config
│  ├─ bigquery.ts
│  ├─ firebase.ts
│  └─ mcu-control-app-50b94242da12.json
├─ contexts
│  ├─ AuthContext.tsx
│  ├─ BluetoothContext.tsx
│  └─ NotificationContext.tsx
├─ eslint.config.js
├─ firebase.json
├─ firestore.indexes.json
├─ firestore.rules
├─ functions
│  ├─ .eslintrc.js
│  ├─ package-lock.json
│  ├─ package.json
│  ├─ src
│  │  └─ index.ts
│  ├─ tsconfig.dev.json
│  └─ tsconfig.json
├─ hooks
│  ├─ useAuth.ts
│  ├─ useBluetooth.ts
│  ├─ useBluetoothTest.ts
│  ├─ useConnectionManager.ts
│  ├─ useMaintenanceData.ts
│  ├─ useNotification.ts
│  ├─ useVehicleData.ts
│  └─ useWifi.ts
├─ navigation
│  └─ AppNavigator.tsx
├─ package-lock.json
├─ package.json
├─ README.md
└─ tsconfig.json

```
```
MCU-ARDUINO
├─ .cursor
│  └─ mcp.json
├─ .firebaserc
├─ app
│  ├─ AboutScreen.tsx
│  ├─ MainMenuScreen.tsx
│  ├─ ProfileScreen.tsx
│  ├─ src
│  │  ├─ About
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ Login
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ MainMenu
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ Profile
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ Register
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  └─ StatusMenu
│  │     ├─ index.tsx
│  │     └─ styles.ts
│  ├─ StatusMenuScreen.tsx
│  └─ _layout.tsx
├─ app.json
├─ assets
│  ├─ ExampleImages
│  │  ├─ android-icon-background.png
│  │  ├─ android-icon-foreground.png
│  │  ├─ android-icon-monochrome.png
│  │  ├─ favicon.png
│  │  ├─ icon.png
│  │  ├─ mcu-icon.png
│  │  ├─ partial-react-logo.png
│  │  ├─ react-logo.png
│  │  ├─ react-logo@2x.png
│  │  ├─ react-logo@3x.png
│  │  └─ splash-icon.png
│  └─ icons
│     ├─ ac.png
│     ├─ auto-icon.png
│     ├─ doors.png
│     ├─ engine.png
│     ├─ home.png
│     ├─ lights.png
│     ├─ menu.png
│     ├─ notifications.png
│     ├─ Radio.jpg
│     ├─ Radio.png
│     ├─ status.png
│     ├─ user-icon.png
│     └─ windows.png
├─ components
│  ├─ arduino
│  │  ├─ Controlbutton
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  └─ MaintenanceProgressBar
│  │     └─ index.tsx
│  ├─ Connection
│  │  ├─ BluetoothConnection.tsx
│  │  ├─ ConnectionMethodModal.tsx
│  │  ├─ connectionStatus.tsx
│  │  ├─ DeviceManagementModal.tsx
│  │  ├─ styles.ts
│  │  ├─ WifiConnection.tsx
│  │  └─ WifiStyles.ts
│  ├─ layout
│  │  ├─ BottomBar
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ MenuBar
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ notifications
│  │  │  ├─ NotificationBadge
│  │  │  │  ├─ index.tsx
│  │  │  │  └─ styles.ts
│  │  │  └─ NotificationCenter
│  │  │     ├─ index.tsx
│  │  │     └─ styles.ts
│  │  ├─ RootLayout.tsx
│  │  └─ TopBar
│  │     ├─ index.tsx
│  │     └─ styles.ts
│  └─ Profile
│     ├─ AddVehicleModal.tsx
│     ├─ AssociateModuleModal.tsx
│     ├─ modalStyles.ts
│     ├─ VehicleCard.tsx
│     └─ vehicleCardStyles.ts
├─ config
│  └─ firebase.ts
├─ contexts
│  ├─ AuthContext.tsx
│  ├─ BluetoothContext.tsx
│  └─ NotificationContext.tsx
├─ eslint.config.js
├─ firebase.json
├─ firestore.indexes.json
├─ firestore.rules
├─ functions
│  ├─ eslint.config.js
│  ├─ lib
│  │  ├─ bigquery.js
│  │  ├─ bigquery.js.map
│  │  ├─ index.js
│  │  └─ index.js.map
│  ├─ package-lock.json
│  ├─ package.json
│  ├─ src
│  │  ├─ bigquery.ts
│  │  └─ index.ts
│  ├─ tsconfig.dev.json
│  └─ tsconfig.json
├─ hooks
│  ├─ useAuth.ts
│  ├─ useBluetooth.ts
│  ├─ useBluetoothTest.ts
│  ├─ useConnectionManager.ts
│  ├─ useMaintenanceData.ts
│  ├─ useNotification.ts
│  ├─ useVehicleData.ts
│  └─ useWifi.ts
├─ navigation
│  └─ AppNavigator.tsx
├─ package-lock.json
├─ package.json
├─ README.md
└─ tsconfig.json

```
```
MCU-ARDUINO
├─ .cursor
│  └─ mcp.json
├─ .firebaserc
├─ app
│  ├─ AboutScreen.tsx
│  ├─ MainMenuScreen.tsx
│  ├─ ProfileScreen.tsx
│  ├─ src
│  │  ├─ About
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ Login
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ MainMenu
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ Profile
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ Register
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  └─ StatusMenu
│  │     ├─ index.tsx
│  │     └─ styles.ts
│  ├─ StatusMenuScreen.tsx
│  └─ _layout.tsx
├─ app.json
├─ assets
│  ├─ ExampleImages
│  │  ├─ android-icon-background.png
│  │  ├─ android-icon-foreground.png
│  │  ├─ android-icon-monochrome.png
│  │  ├─ favicon.png
│  │  ├─ icon.png
│  │  ├─ mcu-icon.png
│  │  ├─ partial-react-logo.png
│  │  ├─ react-logo.png
│  │  ├─ react-logo@2x.png
│  │  ├─ react-logo@3x.png
│  │  └─ splash-icon.png
│  └─ icons
│     ├─ ac.png
│     ├─ auto-icon.png
│     ├─ doors.png
│     ├─ engine.png
│     ├─ home.png
│     ├─ lights.png
│     ├─ menu.png
│     ├─ notifications.png
│     ├─ Radio.jpg
│     ├─ Radio.png
│     ├─ status.png
│     ├─ user-icon.png
│     └─ windows.png
├─ components
│  ├─ arduino
│  │  ├─ Controlbutton
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  └─ MaintenanceProgressBar
│  │     └─ index.tsx
│  ├─ Connection
│  │  ├─ BluetoothConnection.tsx
│  │  ├─ ConnectionMethodModal.tsx
│  │  ├─ connectionStatus.tsx
│  │  ├─ DeviceManagementModal.tsx
│  │  ├─ styles.ts
│  │  ├─ WifiConnection.tsx
│  │  └─ WifiStyles.ts
│  ├─ layout
│  │  ├─ BottomBar
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ MenuBar
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ notifications
│  │  │  ├─ NotificationBadge
│  │  │  │  ├─ index.tsx
│  │  │  │  └─ styles.ts
│  │  │  └─ NotificationCenter
│  │  │     ├─ index.tsx
│  │  │     └─ styles.ts
│  │  ├─ RootLayout.tsx
│  │  └─ TopBar
│  │     ├─ index.tsx
│  │     └─ styles.ts
│  └─ Profile
│     ├─ AddVehicleModal.tsx
│     ├─ AssociateModuleModal.tsx
│     ├─ modalStyles.ts
│     ├─ VehicleCard.tsx
│     └─ vehicleCardStyles.ts
├─ config
│  └─ firebase.ts
├─ contexts
│  ├─ AuthContext.tsx
│  ├─ BluetoothContext.tsx
│  └─ NotificationContext.tsx
├─ eslint.config.js
├─ firebase.json
├─ firestore.indexes.json
├─ firestore.rules
├─ functions
│  ├─ eslint.config.js
│  ├─ lib
│  │  ├─ bigquery.js
│  │  ├─ bigquery.js.map
│  │  ├─ index.js
│  │  └─ index.js.map
│  ├─ package-lock.json
│  ├─ package.json
│  ├─ src
│  │  ├─ bigquery.ts
│  │  └─ index.ts
│  ├─ tsconfig.dev.json
│  └─ tsconfig.json
├─ hooks
│  ├─ useAuth.ts
│  ├─ useBluetooth.ts
│  ├─ useBluetoothTest.ts
│  ├─ useConnectionManager.ts
│  ├─ useMaintenanceData.ts
│  ├─ useNotification.ts
│  ├─ useVehicleData.ts
│  └─ useWifi.ts
├─ navigation
│  └─ AppNavigator.tsx
├─ package-lock.json
├─ package.json
├─ README.md
└─ tsconfig.json

```
```
MCU-ARDUINO
├─ .cursor
│  └─ mcp.json
├─ .firebaserc
├─ app
│  ├─ AboutScreen.tsx
│  ├─ HelpScreen.tsx
│  ├─ MainMenuScreen.tsx
│  ├─ ProfileScreen.tsx
│  ├─ src
│  │  ├─ About
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ Help
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ Login
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ MainMenu
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ Profile
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ Register
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  └─ StatusMenu
│  │     ├─ index.tsx
│  │     └─ styles.ts
│  ├─ StatusMenuScreen.tsx
│  └─ _layout.tsx
├─ app.json
├─ assets
│  ├─ ExampleImages
│  │  ├─ android-icon-background.png
│  │  ├─ android-icon-foreground.png
│  │  ├─ android-icon-monochrome.png
│  │  ├─ favicon.png
│  │  ├─ icon.png
│  │  ├─ mcu-icon.png
│  │  ├─ partial-react-logo.png
│  │  ├─ react-logo.png
│  │  ├─ react-logo@2x.png
│  │  ├─ react-logo@3x.png
│  │  └─ splash-icon.png
│  └─ icons
│     ├─ ac.png
│     ├─ auto-icon.png
│     ├─ doors.png
│     ├─ engine.png
│     ├─ home.png
│     ├─ lights.png
│     ├─ menu.png
│     ├─ notifications.png
│     ├─ Radio.jpg
│     ├─ Radio.png
│     ├─ status.png
│     ├─ user-icon.png
│     └─ windows.png
├─ components
│  ├─ arduino
│  │  ├─ Controlbutton
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  └─ MaintenanceProgressBar
│  │     └─ index.tsx
│  ├─ Connection
│  │  ├─ BluetoothConfigModal.tsx
│  │  ├─ BluetoothConnection.tsx
│  │  ├─ ConnectionMethodModal.tsx
│  │  ├─ connectionStatus.tsx
│  │  ├─ DeviceManagementModal.tsx
│  │  ├─ styles.ts
│  │  ├─ WifiConnection.tsx
│  │  └─ WifiStyles.ts
│  ├─ layout
│  │  ├─ BottomBar
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ MenuBar
│  │  │  ├─ index.tsx
│  │  │  └─ styles.ts
│  │  ├─ notifications
│  │  │  ├─ NotificationBadge
│  │  │  │  ├─ index.tsx
│  │  │  │  └─ styles.ts
│  │  │  └─ NotificationCenter
│  │  │     ├─ index.tsx
│  │  │     └─ styles.ts
│  │  ├─ RootLayout.tsx
│  │  └─ TopBar
│  │     ├─ index.tsx
│  │     └─ styles.ts
│  └─ Profile
│     ├─ AddVehicleModal.tsx
│     ├─ AssociateModuleModal.tsx
│     ├─ modalStyles.ts
│     ├─ VehicleCard.tsx
│     └─ vehicleCardStyles.ts
├─ config
│  └─ firebase.ts
├─ contexts
│  ├─ AuthContext.tsx
│  ├─ BluetoothContext.tsx
│  └─ NotificationContext.tsx
├─ eslint.config.js
├─ firebase.json
├─ firestore.indexes.json
├─ firestore.rules
├─ functions
│  ├─ eslint.config.js
│  ├─ lib
│  │  ├─ bigquery.js
│  │  ├─ bigquery.js.map
│  │  ├─ index.js
│  │  └─ index.js.map
│  ├─ package-lock.json
│  ├─ package.json
│  ├─ src
│  │  ├─ bigquery.ts
│  │  └─ index.ts
│  ├─ tsconfig.dev.json
│  └─ tsconfig.json
├─ hooks
│  ├─ useAuth.ts
│  ├─ useBluetooth.ts
│  ├─ useBluetoothTest.ts
│  ├─ useConnectionManager.ts
│  ├─ useMaintenanceData.ts
│  ├─ useNotification.ts
│  ├─ useVehicleData.ts
│  └─ useWifi.ts
├─ navigation
│  └─ AppNavigator.tsx
├─ package-lock.json
├─ package.json
├─ README.md
└─ tsconfig.json

```