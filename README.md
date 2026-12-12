# 🐧 tux-NFC // Interactive NFC Terminal

Interfaz web ligera diseñada para ser disparada desde un llavero **NFC (NXP Mifare Ultralight — 137 Bytes)**. Combina una terminal simulada con validación de comandos y una **Bento Card camaleónica** que cambia de estética y contexto según la hora del día.

![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![NFC](https://img.shields.io/badge/NFC-NDEF_Type_2-00FF41?style=flat-square)

---

## ⚡ Características

- **Acto I — Terminal de Desbloqueo (`ttyNFC0`):** Simulación de arranque con validación de entrada, sanitización de comandos y alertas visuales de error (`ERR 400` / `ERR 403`).
- **Acto II — Tarjeta Camaleónica Dinámica:** Mutación automática de paleta y perfil según el horario local:
  - `06:00 – 17:59` → **DEV_DAY** (Verde fósforo / enfoque Backend & Linux).
  - `18:00 – 23:59` → **POST_ROCK_NIGHT** (Magenta neón / sesión musical & playlist).
  - `00:00 – 05:59` → **0x00_CYBERPUNK** (Morado cyberpunk / modo nocturno).
- **Optimizado para Tags de Baja Capacidad:** Pensado para apuntar a una URL corta desplegada en Vercel sin saturar los **137 bytes** de memoria del chip.

---

## 💻 Comandos Disponibles

| Comando | Acción |
| :--- | :--- |
| `sudo unlock --tux` | Desbloquea la tarjeta en el modo horario actual |
| `mood --austintv` | Activa el tema nocturno y abre el contexto musical |
| `cyberpunk` | Fuerza el modo `0x00_CYBERPUNK` |
| `whoami` | Muestra información rápida del perfil |
| `help` | Lista los comandos válidos en consola |
| `clear` | Limpia el historial de la terminal |

---

## 🚀 Instalación y Despliegue Local

```bash
# Instalar dependencias
npm install

# Levantar entorno de desarrollo
npm run dev

# Desplegar a producción en Vercel
npx vercel --prod
```

Hecho por @RocketDev-TV

---
