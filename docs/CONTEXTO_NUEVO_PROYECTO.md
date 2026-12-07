# Contexto para abrir un proyecto o chat nuevo · Control de Procesos ICET
Autor del sistema: Francisco Javier Cortés Cabezas (coordinador académico, Institución Ciudadela Educativa Tumaco – ICET, San Andrés de Tumaco, Nariño). Actualizado: 2026-12-07 · versión del sistema **2026.11.26-w**.

## 1. Cómo empezar (pegar en el primer mensaje del chat nuevo)
Continuamos el proyecto «Control de Procesos ICET» (repositorio `franciscojavier1005/imagenes`, rama `claude/teacher-attendance-system-fso0tf`, sin pull request salvo que lo pida). Lee SOLO `docs/ESTADO_ACTUAL.md` (estado, reglas y pendientes); `docs/CONTEXTO_PROYECTO.md` pesa ~190 KB: no lo leas entero, búscalo con grep. Responde en español, corto, sin bloques de código en el chat, y entrega los archivos como adjuntos (solo los que cambiaron; el `.gs` siempre).

## 2. Qué es el sistema
Libro de Google Sheets + Apps Script (aplicación web): (1) asistencia docente (ronda, novedades, reuniones, paneles); (2) **comisiones de evaluación y promoción** (acta por grado y período, turno de edición o modo equipo, historial de 8 días, borradores). Libro real (solo lectura desde la sesión): id `1mZ0QyTwpKid7HlNam1hm5ILUfLFMKks8SmiDS9OeZ-0`.

## 3. Reglas de trabajo del usuario
- Nunca escribir «OPS». No versionar chats ni datos reales sensibles. No escribir en Google, Drive ni OneDrive desde la sesión (solo lectura); lo que se entrega se adjunta y el usuario lo coloca.
- Cada cambio entregado sube la versión SOLO en `apps_script/Leeme.gs` (`VERSION_SISTEMA`, `FECHA_VERSION`, `HISTORIAL_VERSIONES`) y deja una línea en `docs/CONTEXTO_PROYECTO.md`; actualizar `docs/ESTADO_ACTUAL.md` (reemplazar, no acumular) y la copia en `docs/respaldo_contexto/`.
- Si cambia el uso de una pantalla: actualizar `Ayuda.html`, `scripts/manual/comisiones.html`, la guía rápida y regenerar PDF.
- Autoría discreta del usuario en pantallas, libro, informes y todo archivo nuevo.
- «Envíame la última versión» = `python3 scripts/archivar_versiones.py` y enviar el zip `salida_onedrive/App_Asistencia_<versión>.zip` (el usuario lo coloca en la carpeta «App Asistencia» de OneDrive).
- Prefiere paletas suaves, números discretos y controles cómodos en celular. No cambiar muchos archivos a la vez: entregar solo lo que cambia.

## 4. Flujo técnico
1. Editar `apps_script/*.gs` y `*.html`. `apps_script/Comisiones.html` es la fuente (editarlo directamente).
2. `python3 scripts/empaquetar_apps_script.py` → `apps_script/paquete/` (`ICET_completo.gs` + 9 `.html`).
3. Pruebas: `for f in apps_script/pruebas/*.test.js; do node $f; done` (20), `python3 scripts/auditoria_api.py`, navegador `node scripts/pruebas_navegador/integ.js|integ5.js|integ7.js`.
4. Manuales y material: `node scripts/generar_manual_comisiones.js`, `node scripts/generar_guia_rapida.js`, `node scripts/generar_circular_profes.js`, `node scripts/generar_infografia.js`, `node scripts/generar_imagenes_whatsapp.js`, `python3 scripts/generar_manuales_html.py`.
5. Commit y push a la rama indicada.
6. El usuario sube a Apps Script `ICET_completo.gs` y los `.html` que cambiaron y usa «Nueva versión». Lo desplegado debe mostrar la versión vigente (2026.11.26-w); verificar con él antes de depurar.

## 5. Reglas vigentes de comisiones (resumen; detalle en ESTADO_ACTUAL)
- Grado = columna `grupo` de `Estudiantes` (0901, 1001…). Caminar: CS1→6.º y CS2→8.º por defecto («Cambiar integración» por período).
- Matrícula 100 % solo lectura, sale de los listados. **Depurar listados es obligatorio** (sexo, nacionalidad, tipo y número de documento; «Confirmar sexo y documento del curso»). Asistencia con al menos un directivo docente.
- «Retirado» solo con plena seguridad; con dudas, «No asiste» (criterio del rector). Los inhabilitados desaparecen del resto del acta.
- Áreas ↔ Reprobación ↔ Promoción sincronizadas (una sola fuente). Se reprueba por debajo de 2,91 (SIEE 3,0–5,0; el rector redondea desde 2,91). Más de 2 áreas = no promovido; amarillo = 1–2 áreas; rosado = más de 2. 11.º: quien pierde un área no participa en la graduación.
- Reconocimientos: Excelencia y Rendimiento con promedio 4,6 provisional que se confirma (hasta 3 decimales, puesto hasta 10.º); Convivencia sin puesto; Colaboración y Otros sin nota ni puesto (en Otros se elige o crea: porte, puntualidad, sentido de pertenencia…).
- Acta: imprimir ANTES de cerrar y recoger firmas; no se firma dos veces. «Guardar borrador» no es firmar.

## 6. Material ya entregado (en `docs/`)
Guía rápida (`Guia_Rapida_Comisiones_ICET.pdf`), manual (`Manual_Comisiones_ICET.pdf`, 22 págs.), circular para docentes (`Circular_Profes_Comisiones.pdf/.txt`), infografía vertical y 4 tarjetas WhatsApp (`docs/whatsapp/`), manual de asistencia (`Manual_ICET_Asistencia_Docente.pdf`). Vista preliminar del diagnóstico pedagógico: `docs/vista_previa/Diagnostico_Pedagogico_Areas_PRELIMINAR.html`.

## 7. Pendientes
1. **Diagnóstico pedagógico por áreas/grados y entrega pedagógica** (solo vista preliminar, no integrada): modelo tentativo histórico-socioconstructivista con aprendizaje significativo (pendiente del comité de calidad y de la asesoría del Consejo Noruego); rúbrica de 8 criterios y 4 niveles por decidir; falta quién diligencia y la fecha límite; incluir resultados Saber (11.º aún sin descargar; luego 3.º, 5.º, 7.º y 9.º) que el usuario pondrá en la carpeta común. Incluye Caminar Secundaria 1 y 2.
2. Promoción por período («promoción parcial», nombre y vista) en actas de período.
3. Capturas reales del manual desactualizadas (regenerar con pantalla real; la plantilla vieja solo existía en un contenedor anterior).
4. Auditoría de velocidad con todos los grados abiertos; informe Excel de reconocimientos no muestra el detalle de «Otros».
5. Mac/Safari: «No se pudo abrir el archivo» (probar Chrome o ventana privada con UNA cuenta de Google y el enlace completo que termina en `/exec`).
6. El usuario debe correr «unificar actas duplicadas» y corregir `grupo` de promovidos (p. ej. Valencia Ibarra Keyla Johana → 1001). Revisar si los `.xlsx` de la raíz traen datos reales.
7. Botones flotantes ▲ ▼ solo están en Comisiones y Menú (faltan Consulta, Dashboard, Horarios, Novedad, Reunión, Ayuda si los quiere).

## 8. Soporte frecuente
- Restablecer clave de un docente: libro → menú «Asistencia ICET» → «Docentes: restablecer la clave de un docente» → buscar apellido → dejar vacío para que vuelva a ser su cédula (o clave temporal de 6 a 12 números). Al entrar, el docente elige una clave propia. 5 intentos fallidos bloquean 15 minutos.
- Copias de seguridad: el menú «Respaldos: programar copia diaria» se activa una sola vez.
