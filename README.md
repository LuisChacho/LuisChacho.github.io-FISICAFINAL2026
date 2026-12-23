# Plataforma de Evaluación de Máxima Seguridad - Física

Plataforma de evaluación de Física alojada en **GitHub Pages**, configurada con protocolos estrictos de prevención de fraude académico, aleatorización de reactivos, autoguardado persistente y control de intentos.

## 🛡️ Protocolos de Seguridad

1. **Clave de Acceso Inicial:** Para ingresar al registro se requiere la contraseña `CENES2026`.
2. **Registro Obligatorio:** El estudiante debe ingresar Nombres, Apellidos y Número de Cédula antes de iniciar.
3. **Aleatorización Dinámica:** En cada sesión se desordena aleatoriamente la secuencia de las **60 preguntas** y sus opciones de respuesta.
4. **Temporizador de 70 minutos y Autoguardado Real:** El tiempo no se reinicia ni se pierden las respuestas aunque se recargue la página (`F5`), usando `localStorage` con marca de tiempo exacta.
5. **Control de Intentos e IP:** Máximo 2 intentos en total (**1 oficial + 1 adicional**), validado por Cédula y dirección IP.
6. **Registro de Infracciones con Hora:** Al detectar intento de copia, clic derecho, `PrintScreen`, `F12`, cambio de pestaña o salida de pantalla completa, se registra la **hora exacta** y el **motivo**. Al 3er intento, la prueba se cierra automáticamente.
7. **Resultados y Retroalimentación Protegida:** Al finalizar se muestra el puntaje de **1 a 60**, la calificación de **1 a 10** y el historial de infracciones. La retroalimentación requiere la clave `LUIS2026`.

## 📊 Contenido Pedagógico
- Banco completo de **60 reactivos** que abarca Unidades SI, Conversión de Unidades, Vectores, MRU, MRUV, Caída Libre, Lanzamiento Vertical, MCU, MCUV, Leyes de Newton, Dinámica, Estática, Trabajo, Potencia y Energía.