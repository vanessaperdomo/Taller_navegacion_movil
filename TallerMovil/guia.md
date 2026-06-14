Aquí tienes todo consolidado y organizado en un solo bloque, listo para copiar en orden:

---

## Arquitectura del proyecto

El proyecto está hecho con **Expo** (managed workflow), lo cual permite correr la misma app en iOS, Android y Web sin configuración nativa adicional (esto se ve en `app.json`).

Sigue una **arquitectura basada en componentes** (propia de React/React Native), donde la interfaz se construye combinando piezas independientes y reutilizables, cada una con su propia lógica, estado y estilos.

La organización de carpetas es por **tipo/responsabilidad**:
- `screens/`: pantallas de la app.
- `navigation/`: navegadores que conectan las pantallas.
- `data/`: archivos JSON con información estática.
- `assets/`: imágenes e iconos.

A nivel de navegación se usa una **arquitectura de navegadores anidados (Nested Navigators)**: `Stack > Drawer > Tabs > Pantallas`, combinando navegación tipo pila, menú lateral y menú inferior en una sola app.

**Nombre técnico:** Arquitectura de navegación anidada (Nested Navigators) con componentes basada en React Native + Expo, organizada por capas/tipo (screens, navigation, data, assets).

---

## Evidencia de conocimiento

**1. Eventos onPress**

`onPress` es el evento que React Native usa para detectar cuando el usuario toca un elemento en pantalla, como un `TouchableOpacity`, un `Button` o cualquier componente táctil. Es el equivalente al `onClick` de la web, pero pensado para pantallas táctiles (funciona igual en iOS y Android).

En el proyecto se usa en `BotonScreen.js`: cada uno de los tres botones tiene una función `onPress` que ejecuta `setMensaje(...)`, lo cual actualiza el estado del componente y hace que el texto en pantalla cambie dinámicamente sin recargar nada. También se usa en `HomeScreen.js` para navegar entre pantallas (`onPress={() => navigation.navigate('Detalle')}`) y para abrir el menú lateral (`onPress={() => navigation.openDrawer()}`).

**2. Modal / Dialog**

Un `Modal` es una ventana emergente que aparece encima del contenido actual, normalmente usada para mostrar mensajes, alertas o información adicional sin cambiar de pantalla. React Native incluye el componente `Modal` de forma nativa, y funciona igual en iOS y Android.

En `ModalScreen.js`, el modal se controla con una variable de estado `visible` (`useState(false)`). Al presionar el botón "Ver consejo nutricional" se ejecuta `setVisible(true)`, lo que hace aparecer el modal con `animationType="slide"` (entra desde abajo) y `transparent={true}` (deja ver un fondo oscuro semitransparente detrás). Dentro del modal se muestra un consejo de nutrición, y el botón "Entendido" ejecuta `setVisible(false)` para cerrarlo.

**3. Dropdown y Picker**

Un Dropdown (o menú desplegable) permite al usuario elegir una opción entre varias predefinidas. En React Native esto se implementa con el componente `Picker`, de la librería `@react-native-picker/picker`.

En `DropdownScreen.js` se muestran 5 opciones de objetivo nutricional (Perder peso, Ganar músculo, Mantenerse, Mejorar digestión, Aumentar energía). La opción seleccionada se guarda en el estado `seleccionado` mediante `onValueChange`, y se muestra dinámicamente en una tarjeta inferior. Para la compatibilidad multiplataforma se usa `Platform.OS`: en Android el `Picker` se muestra como un campo compacto que abre un diálogo (`mode="dialog"`), mientras que en iOS se muestra como una rueda de selección, por lo que se le da más altura al contenedor (`height: Platform.OS === 'ios' ? 160 : 55`).

**4. Operaciones básicas en React Native (Calculadora)**

La calculadora implementa las cuatro operaciones aritméticas básicas (suma, resta, multiplicación y división) usando dos campos de entrada (`TextInput`) con `keyboardType="numeric"`, que solo permiten ingresar números.

Cada operación está definida como una función independiente (`sumar`, `restar`, `multiplicar`, `dividir`). Estas funciones convierten el texto ingresado a número usando `parseFloat()`, realizan el cálculo correspondiente, y guardan el resultado en el estado `resultado` mediante `setResultado(...)`. Como el resultado está ligado a un estado de React, cualquier cambio se refleja automáticamente en pantalla (esto es lo que se llama "actualización dinámica"). También existe un botón "Limpiar" que reinicia ambos campos y el resultado a su valor inicial.

**5. ScrollView y FlatList**

`ScrollView` es un contenedor que permite desplazar verticalmente todo su contenido cuando este no cabe en la pantalla. Se usa en pantallas como `PerfilScreen`, `ConfiguracionScreen`, `DetalleScreen`, `CalculadoraScreen` y `HomeScreen`, donde el contenido es fijo pero puede ser más largo que el alto de la pantalla.

`FlatList`, en cambio, es un componente optimizado para mostrar listas largas de datos, porque solo renderiza los elementos visibles en pantalla (mejor rendimiento que un `ScrollView` con un `.map()`). En `ScrollScreen.js` se usa `FlatList` para mostrar una lista de consejos nutricionales. Además se implementa "Scroll Loading": cuando el usuario llega casi al final de la lista (`onEndReached`, con `onEndReachedThreshold={0.3}`), se ejecuta la función `cargarMas()`, que simula una carga de 1.5 segundos con `setTimeout` y muestra un `ActivityIndicator` (el spinner de carga) mientras se agregan más elementos al arreglo `elementos`.

**6. React Navigation**

React Navigation es la librería estándar para manejar la navegación entre pantallas en aplicaciones React Native, compatible con iOS y Android. Funciona mediante "navegadores" (Navigators) que se anidan unos dentro de otros, y todos deben estar envueltos por un componente raíz llamado `NavigationContainer`, que se configura una sola vez en `App.js`.

En el proyecto, `App.js` solo contiene `NavigationContainer` envolviendo a `StackNavigator`, que es el punto de entrada de toda la navegación.

**7. Stack Navigation**

El Stack Navigator organiza las pantallas como una "pila" (stack), igual que una pila de cartas: cada nueva pantalla se coloca encima de la anterior, y al presionar el botón de volver (atrás), se quita la pantalla actual y se regresa a la anterior. Esto se hace con `createStackNavigator` de `@react-navigation/stack`.

En `StackNavigator.js` hay dos pantallas registradas: `DrawerNavigator` (con `headerShown: false`, porque es la pantalla raíz que contiene todo lo demás) y `Detalle` (la pantalla de "Comidas Saludables"), que se abre encima del Drawer y tiene su propio header con botón de volver, gracias al `headerTintColor` configurado.

**8. Bottom Navigation (Bottom Tabs)**

El Bottom Tabs Navigator (`createBottomTabNavigator` de `@react-navigation/bottom-tabs`) crea el menú de pestañas que aparece fijo en la parte inferior de la pantalla, permitiendo cambiar entre secciones principales de la app con un solo toque, sin perder el estado de cada una.

En `BottomTabs.js` se definen 4 pestañas: Inicio (`HomeScreen`), Perfil (`PerfilScreen`), Comidas (`DetalleScreen`) y Configuración (`ConfiguracionScreen`). Se personalizó el color de la pestaña activa (verde) e inactiva (gris), el fondo, la altura de la barra y el estilo del header.

**9. Drawer Layout**

El Drawer Navigator (`createDrawerNavigator` de `@react-navigation/drawer`) crea un menú lateral deslizable que se abre desde el borde izquierdo de la pantalla (con un gesto de deslizar o tocando el ícono de menú), y es compatible tanto con iOS como con Android.

En `DrawerNavigator.js`, la primera pantalla del Drawer ("Nutrición") es en realidad `BottomTabs` completo, es decir, el menú lateral contiene al menú inferior. Además, desde el Drawer se puede acceder directamente a las pantallas de Botones, Modal, Dropdown, Calculadora y Consejos (Scroll), que no forman parte del menú inferior.

---

## Estructura general de navegación del proyecto

La app está organizada en capas anidadas, de afuera hacia adentro:

`StackNavigator` (la capa más externa, controla "ir y volver" entre pantallas) → contiene a `DrawerNavigator` (el menú lateral) → contiene a `BottomTabs` (el menú inferior) → contiene a las pantallas finales (`HomeScreen`, `PerfilScreen`, `DetalleScreen`, `ConfiguracionScreen`).

En resumen: `Stack > Drawer > Tabs > Pantallas`.

Esto significa que cuando la app abre, lo primero que se ve es `HomeScreen` (pestaña "Inicio"), pero esa pantalla está al mismo tiempo dentro del Drawer (por eso se puede abrir el menú lateral) y dentro de los Tabs (por eso se ve la barra inferior). Las pantallas Botones, Modal, Dropdown, Calculadora y Consejos solo son accesibles desde el Drawer (menú lateral), no desde la barra inferior. Y la pantalla Detalle es la única que vive en el Stack más externo, por lo que al entrar a ella aparece con un header propio y un botón de volver atrás, regresando al Drawer/Tabs.

---

## Componentes de React Native utilizados

- `View`: contenedor de layout (equivalente a un `<div>`), usado en todas las pantallas para organizar el contenido.
- `Text`: muestra cualquier texto en pantalla (títulos, etiquetas, valores, mensajes).
- `TouchableOpacity`: botón táctil, usado en `BotonScreen`, `ModalScreen`, `HomeScreen` y `CalculadoraScreen` para todas las acciones con `onPress`.
- `TextInput`: campo de entrada de texto/números, usado en `CalculadoraScreen` para ingresar los valores de las operaciones.
- `Image`: muestra imágenes desde una URL, usado en `PerfilScreen`, `DetalleScreen` y `HomeScreen` para mostrar la foto de perfil y las imágenes de las comidas.
- `ScrollView`: contenedor desplazable, usado en `PerfilScreen`, `ConfiguracionScreen`, `DetalleScreen`, `CalculadoraScreen` y `HomeScreen`.
- `FlatList`: lista optimizada con scroll, usada en `ScrollScreen` para los consejos nutricionales.
- `ActivityIndicator`: spinner de carga, usado en `ScrollScreen` mientras se cargan más elementos.
- `Modal`: ventana emergente, usada en `ModalScreen`.
- `Picker` (de `@react-native-picker/picker`): menú desplegable, usado en `DropdownScreen`.
- `StyleSheet`: define y organiza los estilos visuales de cada pantalla.
- `SafeAreaView` y `StatusBar`: usados en `ScrollScreen` para respetar los márgenes seguros del dispositivo y controlar el estilo de la barra de estado.
- `Platform`: usado en `DropdownScreen` para aplicar estilos diferentes según el sistema operativo (iOS/Android).

---

## Componentes de React Navigation utilizados

- `NavigationContainer` (de `@react-navigation/native`): componente raíz que envuelve toda la navegación de la app, configurado en `App.js`.
- `createStackNavigator` (de `@react-navigation/stack`): crea el navegador tipo pila, usado en `StackNavigator.js`.
- `createDrawerNavigator` (de `@react-navigation/drawer`): crea el menú lateral, usado en `DrawerNavigator.js`.
- `createBottomTabNavigator` (de `@react-navigation/bottom-tabs`): crea el menú inferior de pestañas, usado en `BottomTabs.js`.

---

## Hooks de React utilizados

- `useState`: usado en `BotonScreen` (para el mensaje), `ModalScreen` (para mostrar/ocultar el modal), `DropdownScreen` (para la opción seleccionada), `CalculadoraScreen` (para los dos valores y el resultado), y `ScrollScreen` (para los elementos cargados y el estado de carga).

---
