# GameStore — Tienda de Videojuegos

Página principal estática (`index.html`) para la tienda de videojuegos **GameStore**, desarrollada con **HTML5 semántico**, **Bootstrap 5.3 (CDN)**, **Bootstrap Icons (CDN)**, **CSS3 personalizado** con estética gamer oscura y **JavaScript vanilla** modular.

El proyecto usa exclusivamente **rutas relativas** y recursos locales en `img/`, por lo que es 100 % compatible con:
- **XAMPP local** (`http://localhost/gamestore/`)
- **Entrega comprimida en ZIP**
- **Despliegue estático en Vercel**

---

## Estructura del proyecto

```text
gamestore/
├── index.html          # Estructura HTML5 semántica y componentes Bootstrap 5
├── css/
│   └── estilos.css     # Tema oscuro gamer (#0b0e17 / #131826) con acentos morado y azul/cian
├── js/
│   └── script.js       # Lógica modular de carrito con alert() y feedback temporal en botones
├── img/
│   ├── banner-1.jpg    # Slide 1: Grand Theft Auto VI (1280x720)
│   ├── banner-2.jpg    # Slide 2: The Legend of Zelda: Ocarina of Time Remake (1280x720)
│   ├── banner-3.jpg    # Slide 3: Elden Ring: Shadow of the Erdtree (1280x720)
│   ├── banner-4.jpg    # Slide 4: Cyberpunk 2077: Phantom Liberty (1280x720)
│   ├── banner-5.jpg    # Slide 5: God of War Ragnarök (1280x720)
│   ├── juego-1.jpg     # Card 1: Grand Theft Auto VI (800x500)
│   ├── juego-2.jpg     # Card 2: The Legend of Zelda: Ocarina of Time Remake (800x500)
│   ├── juego-3.jpg     # Card 3: Cyberpunk 2077: Ultimate Edition (800x500)
│   ├── juego-4.jpg     # Card 4: Forza Horizon 5 (800x500)
│   ├── juego-5.jpg     # Card 5: Resident Evil 4 Remake (800x500)
│   └── juego-6.jpg     # Card 6: Elden Ring: Shadow of the Erdtree (800x500)
├── .gitignore          # Exclusiones de archivos del sistema y editor
└── README.md           # Documentación del proyecto
```

---

## Características implementadas

- **Navbar responsive (`sticky-top`):** barra oscura con logo **GameStore** e ícono de control (`bi-controller`), botón hamburguesa en móvil y exactamente **3 menús desplegables** con **5 subítems cada uno**:
  - **Géneros:** Acción, RPG, Aventura, Deportes, Terror.
  - **Plataformas:** PC, PlayStation 5, Xbox Series X|S, Nintendo Switch, Steam Deck.
  - **Nosotros:** Quiénes somos, Sucursales, Envíos y garantías, Preguntas frecuentes, Contacto.
- **Carousel de destacados (5 slides):** autoplay automático cada **4 segundos** (`data-bs-ride="carousel"`, `data-bs-interval="4000"`), 5 indicadores clicables, controles anterior/siguiente, imágenes locales `16:9` con `object-fit: cover` y degradado oscuro (`linear-gradient`) para lectura nítida en móvil y escritorio.
- **Catálogo responsive (6 tarjetas `.card`):** grid estricto de Bootstrap 5 (`row-cols-1 row-cols-md-2 row-cols-lg-3 g-4`), altura uniforme (`h-100`), cuerpo flexible (`d-flex flex-column`) con precio y botón `"Comprar"` alineados al fondo (`mt-auto`), y dos badges diferenciados por color (**Plataforma** y **Género**).
- **Lógica de carrito (`js/script.js`):** al presionar `"Comprar"` acumula cantidad de artículos y total a pagar (2 decimales), muestra el resumen en un `alert()` nativo y cambia el botón temporalmente a `"Agregado"` (`btn-success`) deshabilitado durante `1.5 s`.
- **Footer responsive (3 columnas):** columnas `col-12 col-md-4` con información de la tienda, enlaces rápidos, 5 redes sociales con íconos (Facebook, Instagram, TikTok, Discord, YouTube) y barra de derechos de autor.

---

## Tecnologías utilizadas

- **HTML5** semántico (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- **Bootstrap 5.3.3** (CSS y JS Bundle vía CDN jsDelivr)
- **Bootstrap Icons 1.11.3** (vía CDN jsDelivr)
- **CSS3** (Custom Properties, Flexbox, degradados y diseño responsive)
- **JavaScript ES6+** (vanilla, modular y sin dependencias adicionales)

---

## Vista previa local y despliegue

### 1. Con XAMPP
1. Inicia el módulo **Apache** en el panel de control de XAMPP.
2. Abre en tu navegador: `http://localhost/gamestore/`

### 2. Apertura directa o servidor estático local
- Puedes abrir `index.html` directamente en cualquier navegador moderno o servir la carpeta con cualquier servidor HTTP estático (por ejemplo `python -m http.server 8000`).

### 3. Despliegue en Vercel
1. Sube la rama `main` a tu repositorio en GitHub.
2. Importa el repositorio en [Vercel](https://vercel.com/new).
3. Selecciona **Framework Preset: Other** (sitio estático), directorio raíz `./` y haz clic en **Deploy**.
