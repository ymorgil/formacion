# 🌐 Webvilla

Chuleta para mantener la web del centro con Divi: el código se pega en un **Módulo de código**.

## Entradas

!!! note "Configuración entradas"
    1. Imagen destacada de **w320px por h180px** de altura con una proporción 16:9
    2. CONTENIDO
          - Seleccionar texto y justificar.
    3. DISEÑO 
          - Texto - {tamaño 18px}
          - Texto de subtítulo - H1:{NEGRITA}
    4. Cajón verde - Configuración - Diseño - Separación - Superior {-66px}

## Documentos PDF

**Barra de descarga**

```html
<div style="background-color: #CCD; padding: 8px 15px; border-radius: 6px; border-left: 4px solid #4169E1; margin: 25px; font-family: Arial, sans-serif; justify-content: space-between; align-items: center; max-width: 90%;"><span style="color: #333; font-weight: bold; font-size: 0.95rem;">📄 nombre </span> <a style="background-color: #4169E1; color: #fff; padding: 5px 12px; text-decoration: none; border-radius: 4px; font-size: 0.85rem; font-weight: bold;margin-left:24px" href="URL.........." target="_blank" rel="noopener">DESCARGAR</a></div>
```
<div style="background-color: #CCD; padding: 8px 15px; border-radius: 6px; border-left: 4px solid #4169E1; margin: 25px; font-family: Arial, sans-serif; justify-content: space-between; align-items: center; max-width: 90%;"><span style="color: #333; font-weight: bold; font-size: 0.95rem;">  📄 Baremación provisional del alumnado</span> <a style="background-color: #4169E1; color: #fff; padding: 5px 12px; text-decoration: none; border-radius: 4px; font-size: 0.85rem; font-weight: bold;margin-left:24px" href="https://www3.gobiernodecanarias.org/medusa/edublog/cifpvilladeaguimes/wp-content/uploads/sites/706/2026/06/BAREMACION-PROVISIONAL-ALUMNADO-26-27.pdf" target="_blank" rel="noopener">DESCARGAR</a></div>

**PDF visible en la página**

```html
<div style="text-align:center;">
[pdf-embedder url="URL......."]
</div>
```

```html
<!-- /wp:file -->
<div class="wp-block-file"><object class="wp-block-file__embed" style="width: 100%; height: 600px;" data="https://www3.gobiernodecanarias.org/medusa/edublog/cifpvilladeaguimes/wp-content/uploads/sites/706/2026/06/Vacantes-2o-cursos-26-27.pdf" type="application/pdf" aria-label="LISTADO VACANTES GRUPOS 2º CURSO 2026/2027"></object><a id="wp-block-file--media-f1daa344-ed71-43e1-9c34-713a34d48cd6" href="https://www3.gobiernodecanarias.org/medusa/edublog/cifpvilladeaguimes/wp-content/uploads/sites/706/2026/06/Vacantes-2o-cursos-26-27.pdf"></a></div>
<div class="wp-block-file"></div>
<!-- /wp:file -->
```

## Tarjeta de noticia

Imagen, fecha, título, resumen y botón. En Divi: añade una **fila**, dentro un **Módulo de código** y pega el bloque completo. Para una cuadrícula, usa una fila de 3 columnas y repite el módulo.

Cambia cada vez el enlace (`href`), la imagen (`src`), su texto alternativo (`alt`), la fecha, el título y el resumen. El color del botón está en `.snw-card__cta`.

??? example "Código de la tarjeta"

    ```html
    <div class="snw-card">
      <a href="https://tu-centro.es/noticia-ejemplo/" class="snw-card__link">
        <div class="snw-card__img">
          <img src="https://tu-centro.es/wp-content/uploads/2026/07/ejemplo.jpg" alt="Descripción de la imagen de la noticia" loading="lazy">
          <span class="snw-card__date">08 Jul 2026</span>
        </div>
        <div class="snw-card__body">
          <h3 class="snw-card__title">Título de la noticia o evento</h3>
          <p class="snw-card__excerpt">
            Resumen breve de una o dos líneas que enganche a hacer clic y explique de qué trata la noticia.
          </p>
          <span class="snw-card__cta">Leer más →</span>
        </div>
      </a>
    </div>

    <style>
    .snw-card {
      font-family: inherit;
      max-width: 360px;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 2px 10px rgba(0,0,0,0.08);
      transition: transform .2s ease, box-shadow .2s ease;
      background: #fff;
    }
    .snw-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 20px rgba(0,0,0,0.12);
    }
    .snw-card__link {
      text-decoration: none;
      color: inherit;
      display: block;
    }
    .snw-card__img {
      position: relative;
      aspect-ratio: 16 / 9;
      overflow: hidden;
    }
    .snw-card__img img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .snw-card__date {
      position: absolute;
      top: 10px;
      left: 10px;
      background: rgba(20, 20, 20, 0.75);
      color: #fff;
      font-size: 0.75rem;
      padding: 4px 10px;
      border-radius: 20px;
    }
    .snw-card__body {
      padding: 16px 18px 20px;
    }
    .snw-card__title {
      margin: 0 0 8px;
      font-size: 1.05rem;
      line-height: 1.3;
      color: #1a1a1a;
    }
    .snw-card__excerpt {
      margin: 0 0 12px;
      font-size: 0.9rem;
      line-height: 1.5;
      color: #555;
    }
    .snw-card__cta {
      font-size: 0.85rem;
      font-weight: 600;
      color: #4b2e83; /* ajusta al color corporativo del centro */
    }

    @media (max-width: 480px) {
      .snw-card {
        max-width: 100%;
      }
    }
    </style>
    ```

## Claude en Chrome

Sirve para tareas repetitivas en `wp-admin`: enlaces rotos, entradas sin imagen destacada, rellenar campos o pegar un texto ya redactado. Trabaja con tu sesión y tus permisos, así que pídele siempre que no guarde ni publique sin tu confirmación.

```text
Entra en wp-admin → Entradas. Revisa las últimas 20 de la categoría
"Noticias" y dime cuáles no tienen imagen destacada.
No cambies nada, solo dame la lista.
```

```text
Abre "Oferta formativa" en el editor de Divi, comprueba los enlaces de
la tabla de ciclos y dime cuáles devuelven 404. No los edites.
```

```text
Crea una entrada nueva con este título y este texto, categoría
"Noticias", y avísame para revisarla antes de publicar.
```
