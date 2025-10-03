# 🏢 Portafolio Empresarial - TechSolutions Pro

Un portafolio profesional moderno creado con **Next.js 14**, **TailwindCSS**, y **Framer Motion**. Perfecto para empresas de tecnología que desean mostrar sus servicios, equipo y proyectos de manera impactante.

![Portfolio Preview](https://via.placeholder.com/1200x600?text=TechSolutions+Pro+Preview)

## ✨ Características Principales

- 🚀 **Next.js 14** - Última versión con App Router y optimizaciones automáticas
- 🎨 **Diseño Moderno** - Interfaz elegante con animaciones suaves y efectos visuales
- 📱 **Totalmente Responsivo** - Se adapta perfectamente a todos los dispositivos
- 🎯 **Interactividad** - Efectos hover, animaciones y transiciones fluidas
- 👥 **Sección de Equipo** - Perfiles completos de fundadores y equipo
- 📊 **Portafolio de Proyectos** - Showcase profesional con filtros y modales
- 🌐 **SEO Optimizado** - Meta tags, Open Graph y structured data
- 🚀 **Alto Rendimiento** - Optimizado para Core Web Vitals
- 🔄 **Despliegue Automático** - Listo para Render.com y Vercel

## 🛠️ Tecnologías Utilizadas

- **Framework:** Next.js 14 (App Router)
- **Frontend:** React 18, JavaScript ES6+
- **Estilos:** TailwindCSS, CSS personalizado
- **Animaciones:** Framer Motion
- **Iconos:** React Icons
- **Optimización:** Next.js Image Optimization, Webpack 5
- **Linting:** ESLint, Prettier

## 📦 Instalación Local

### Requisitos Previos
- Node.js (v18 o superior)
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/tuusuario/empresa-portafolio.git
   cd empresa-portafolio
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   # o
   yarn install
   ```

3. **Iniciar el servidor de desarrollo**
   ```bash
   npm run dev
   # o
   yarn dev
   ```

4. **Abrir en el navegador**
   - El proyecto se abrirá automáticamente en `http://localhost:3000`

## 🎨 Personalización

### 1. **Modificar Información de la Empresa**

Edita `data/company.js` para personalizar:
- Nombre de la empresa
- Descripción y tagline
- Información de contacto
- Redes sociales
- Servicios ofrecidos

### 2. **Actualizar Equipo**

Modifica `data/team.js` con la información de tu equipo:
- Fundadores y sus perfiles
- Miembros del equipo
- Habilidades y logros
- Links a redes sociales

### 3. **Agregar Proyectos**

Actualiza `data/projects.js` con tus proyectos:
- Títulos y descripciones
- Tecnologías utilizadas
- Imágenes y galerías
- Links a demos y repositorios
- Información del cliente

### 4. **Personalizar Estilos**

Modifica `app/globals.css` para cambiar:
- Colores principales
- Tipografías
- Animaciones
- Efectos visuales

## 🚀 Despliegue en Render.com (Gratis)

### Método 1: Usando GitHub (Recomendado)

1. **Subir a GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/tuusuario/empresa-portafolio.git
   git push -u origin main
   ```

2. **Configurar en Render.com**
   - Crea una cuenta en [Render.com](https://render.com)
   - Conecta tu cuenta de GitHub
   - Crea un nuevo "Web Service"
   - Selecciona tu repositorio
   - Configura:
     - **Environment:** Node
     - **Build Command:** `npm install && npm run build`
     - **Start Command:** `npm start`
     - **Branch:** `main`

3. **Variables de Entorno (Opcionales)**
   ```bash
   NODE_ENV=production
   NEXT_PUBLIC_API_URL=https://api.tuempresa.com
   ```

4. **Desplegar**
   - Render.com desplegará automáticamente tu sitio
   - Obtendrás una URL gratuita como `https://empresa-portafolio.onrender.com`

### Método 2: Usando el archivo render.yaml

El proyecto incluye un archivo `render.yaml` que configura automáticamente el despliegue:

```yaml
services:
  - type: web
    name: empresa-portafolio
    env: node
    buildCommand: npm install && npm run build
    startCommand: npm start
    branch: main
```

## 📁 Estructura del Proyecto

```
empresa-portafolio/
├── app/
│   ├── globals.css          # Estilos globales
│   ├── layout.js            # Layout principal de Next.js
│   └── page.js              # Página principal
├── components/
│   ├── Header.jsx           # Navegación superior
│   ├── Hero.jsx             # Sección hero con animaciones
│   ├── Services.jsx         # Servicios de la empresa
│   ├── Team.jsx             # Equipo y fundadores
│   ├── Projects.jsx         # Portafolio de proyectos
│   └── Contact.jsx          # Formulario de contacto
├── data/
│   ├── company.js           # Información de la empresa
│   ├── team.js              # Datos del equipo
│   └── projects.js          # Proyectos y servicios
├── public/
│   ├── robots.txt           # Configuración para SEO
│   └── manifest.json        # PWA manifest
├── next.config.js           # Configuración de Next.js
├── tailwind.config.js       # Configuración de TailwindCSS
├── render.yaml              # Configuración de Render.com
└── README.md               # Este archivo
```

## 🎯 Características Avanzadas

### Animaciones y Efectos
- **Typewriter Effect** en el título principal
- **Scroll Animations** con Intersection Observer
- **Hover Effects** en tarjetas y botones
- **Particle Background** en la sección hero
- **Modal Animations** con Framer Motion
- **Smooth Scrolling** entre secciones

### Componentes Interactivos
- **Filtros de Proyectos** por categoría
- **Modales de Detalle** para proyectos y equipo
- **Formulario de Contacto** avanzado con validación
- **Menú de Navegación** responsive con animaciones
- **Galería de Imágenes** en proyectos

### Optimizaciones
- **Image Optimization** automática con Next.js
- **Code Splitting** automático
- **SEO Optimizado** con meta tags dinámicos
- **PWA Ready** con manifest.json
- **Core Web Vitals** optimizados

## 📊 Performance

El proyecto está optimizado para:
- **First Contentful Paint:** < 1.5s
- **Largest Contentful Paint:** < 2.5s
- **Cumulative Layout Shift:** < 0.1
- **First Input Delay:** < 100ms

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm run dev         # Iniciar servidor de desarrollo
npm run build       # Construir para producción
npm run start       # Iniciar servidor de producción
npm run lint        # Ejecutar ESLint

# Utilidades
npm run analyze     # Analizar bundle size
npm run export      # Exportar sitio estático
```

## 📱 Responsive Design

El portafolio está completamente optimizado para:
- 📱 Móviles (320px - 768px)
- 📱 Tablets (768px - 1024px)
- 💻 Escritorio (1024px+)
- 🖥️ Pantallas grandes (1440px+)

## 🎨 Paleta de Colores

- **Primario:** Azul (#3b82f6)
- **Secundario:** Púrpura (#8b5cf6)
- **Fondo:** Blanco (#ffffff)
- **Texto:** Gris oscuro (#1f2937)
- **Acento:** Gradiente azul-púrpura

## 📞 Soporte

Si tienes alguna pregunta o problema:

1. 📧 Email: contacto@techsolutionspro.com
2. 💬 LinkedIn: [TechSolutions Pro](https://linkedin.com/company/techsolutionspro)
3. 🐛 Issues: Crea un issue en GitHub

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está licenciado bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 🙏 Agradecimientos

- [Next.js](https://nextjs.org/) por el framework
- [TailwindCSS](https://tailwindcss.com/) por los estilos
- [Framer Motion](https://www.framer.com/motion/) por las animaciones
- [Render](https://render.com/) por el hosting gratuito
- [React Icons](https://react-icons.github.io/) por los iconos

---

## 🚀 Próximos Pasos

1. **Personalizar contenido** - Actualiza los datos en `data/`
2. **Agregar imágenes** - Sustituye las imágenes de placeholder
3. **Configurar dominio** - Conecta tu dominio personalizado
4. **Agregar analytics** - Implementa Google Analytics o similar
5. **Optimizar SEO** - Ajusta meta tags y contenido

**⭐ Si este proyecto te fue útil, no olvides darle una estrella!**

**🚀 ¡Ahora crea tu portafolio empresarial y muestra tu excelencia al mundo!**