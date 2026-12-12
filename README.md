# Finanzas Operativas · Repaso PYMEX 2026

Web de repaso del curso de Finanzas Operativas (PYMEX Sevilla 2026), preparada por el tutor **José Antonio Sola** para el examen tipo test del 14 de diciembre.

Incluye:
- Los contenidos organizados por módulos.
- Esquemas y 9 simuladores interactivos:
  - Beneficio vs caja.
  - NOF–FM–déficit.
  - Días ↔ euros.
  - Crecimiento.
  - Pronto pago.
  - Límite de crédito.
  - Scoring.
  - Ratios bancarias.
  - Deuda vs capital.
- Chuleta de fórmulas y glosario.
- Tests por módulo y 3 simulacros cronometrados de 15 preguntas en 15 minutos.

## Estructura
| Ruta | Contenido |
|---|---|
| `index.html` | Web generada. **No editar a mano**: se genera con `build.sh` a partir de `src/`. |
| `src/*.html` | Contenido de cada módulo. |
| `assets/style.css` | Estilos. |
| `assets/app.js` | Navegación, mini-juego, glosario y motor de tests. |
| `assets/sims.js` | Simuladores. |
| `assets/preguntas.js` | Banco de preguntas. Es la fuente única para la web y para los formularios. |
| `assets/forms.js` | Enlaces a los Google Forms. Pegar aquí las URL. |
| `formularios/crear_formularios.gs` | Script de Google Apps Script que crea los 8 formularios. |

Para regenerar `index.html` y el script después de editar: `sh build.sh`

## Publicar en GitHub Pages
1. Crear un repositorio público en GitHub y subir esta carpeta.
2. En el repositorio, ir a *Settings → Pages → Branch: main / root → Save*.
3. La web queda en `https://<usuario>.github.io/<repositorio>/`.

## Crear los formularios Google
1. Ir a https://script.google.com → *Nuevo proyecto*.
2. Borrar el contenido y pegar todo `formularios/crear_formularios.gs`.
3. Seleccionar la función `crearFormularios` → *Ejecutar* y autorizar los permisos.
4. En *Registro de ejecución* aparecen las URL. Pegarlas en `assets/forms.js` y volver a subir la web.
