# Encuesta de la clase · Laboratorios 1 y 2

Aplicación de React creada con Vite para la **Unidad 2 (React)** de Programación Integrativa de Componentes Web. Implementa la interfaz interactiva de la Encuesta de la clase con las tres pantallas apiladas (**Registro**, **Preguntas** y **Administración**) utilizando componentes reutilizables, `props`, composición con `children`, manejo de eventos, estado inmutable con `useState`, flujo de datos unidireccional, `useId`, semántica HTML y atributos ARIA.

## Qué incluye cada avance

- **Laboratorio 1**: estructura del proyecto con Vite, 8 componentes en `src/components/`, datos en `src/data/questions.js`, composición con `children` en `Panel` y `QuestionCard`, y accesibilidad (`label`/`htmlFor`, `fieldset`/`legend`, `aria-describedby`).
- **Laboratorio 2**:
  - Manejadores `onChange` en `ChoiceOption` y `TextAnswer`, y `<button type="button" onClick={handleClear}>` («Borrar mis respuestas»).
  - Estado `answers` en `App` (`useState({})`) actualizado de forma inmutable con spread (`setAnswers((prev) => ({ ...prev, [questionId]: value }))`).
  - Flujo unidireccional: `answers` baja por props (`checked` y `value`) y los avisos suben por `onAnswer(questionId, value)`.
  - Progreso derivado (`answered`) mostrado en `Header` dentro de `<p aria-live="polite">Respondiste N de 3 preguntas</p>`, con el botón de borrar deshabilitado cuando no hay respuestas.
  - `Panel` reutilizable con `title`, `children` e identificador único generado con `useId()`.

## Requisitos

- Node.js 22 LTS o superior
- npm

## Cómo ejecutar el proyecto

1. Clonar el repositorio y entrar a la carpeta del proyecto:
   ```bash
   git clone https://github.com/SantyRojas-2005/Lab-PIC.git
   cd Lab-PIC
   ```
2. Instalar las dependencias:
   ```bash
   npm install
   ```
3. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. Abrir en el navegador la dirección que indique Vite (por defecto `http://localhost:5173`).

### Otros comandos útiles

- Revisar el código con el linter:
  ```bash
  npm run lint
  ```
- Compilar la versión de producción:
  ```bash
  npm run build
  ```

## Estructura del proyecto

```text
encuesta/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── data/
    │   └── questions.js
    └── components/
        ├── AdminQuestionForm.jsx
        ├── ChoiceOption.jsx
        ├── Footer.jsx
        ├── Header.jsx
        ├── Panel.jsx
        ├── QuestionCard.jsx
        ├── RegisterForm.jsx
        └── TextAnswer.jsx
```

## Declaración de uso de IA

- **Qué se revisó y verificó**: se comprobó que `answers` vive únicamente en `App`, que el contador del encabezado se deriva de `answers` sin otro `useState`, que ningún manejador se invoca al renderizar, que `Panel` genera sus `id` con `useId` sin `aria-labelledby` rotos, que `npm run lint` y `npm run build` terminan sin errores, y que en Chrome DevTools y React DevTools el estado, las props y la accesibilidad funcionan sin errores ni avisos en consola.
