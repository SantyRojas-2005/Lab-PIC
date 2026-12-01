# Encuesta de la clase · Laboratorio 1

Aplicación de React creada con Vite para la **Unidad 2 (React)** de Programación Integrativa de Componentes Web. Implementa la interfaz de la Encuesta de la clase con las tres pantallas apiladas (**Registro**, **Preguntas** y **Administración**) utilizando componentes reutilizables, `props`, composición con `children`, semántica HTML y atributos ARIA.

## Requisitos

- Node.js 22 LTS o superior
- npm

## Cómo ejecutar el proyecto

1. Clonar el repositorio y entrar a la carpeta del proyecto:
   ```bash
   git clone <URL-DEL-REPOSITORIO>
   cd encuesta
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

- **Qué se revisó y verificó**: se comprobó que `src/data/questions.js` coincide con el archivo entregado en `Lab1_Encuesta_kit.zip`, que ningún componente lee `questions` directamente desde su interior, que todas las rutas de `import` usan `./` con las mayúsculas exactas, que `npm run lint` y `npm run build` pasan sin errores, y que en Chrome DevTools cada campo y cada pregunta muestran su `Name` y `Description` accesibles.
