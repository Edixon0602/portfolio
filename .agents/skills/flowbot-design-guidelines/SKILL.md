---
name: flowbot-design-guidelines
description: Lineamientos de diseño y UI/UX para FlowBot, y generación de documentos de diseño mediante Python.
---

# FlowBot Design Guidelines

Esta skill define los lineamientos de diseño para la aplicación FlowBot y proporciona herramientas para generar la documentación de diseño de forma automatizada sin ensuciar la carpeta raíz del proyecto.

## Principios de Diseño
- **Framework CSS**: El proyecto utiliza **Tailwind CSS (v4)**. Todas las clases de utilidad deben adherirse a las convenciones de Tailwind.
- **Responsive Design**: La aplicación debe ser "Mobile-First", escalando a pantallas más grandes mediante los breakpoints de Tailwind (`sm:`, `md:`, `lg:`, `xl:`).
- **Accesibilidad**: Mantener contraste adecuado, utilizar etiquetas semánticas de HTML y atributos ARIA cuando sea necesario.
- **Componentes**: Fomentar la reutilización de elementos UI para mantener consistencia visual.

## Generación de Documentos con Python
Para mantener la limpieza de la carpeta raíz del proyecto, los documentos relativos a la interfaz, especificaciones de diseño u otros reportes se generarán utilizando un script de Python.

### Estructura de Archivos
- **Script Generador**: `scripts/generate_docs.py`
- **Directorio de Salida**: `docs_output/` (ubicado dentro de la carpeta de la skill).

### Ejecución
Puedes generar el documento base de lineamientos ejecutando el siguiente comando:
```powershell
python .agents/skills/flowbot-design-guidelines/scripts/generate_docs.py
```
Los archivos resultantes se alojarán en `.agents/skills/flowbot-design-guidelines/docs_output/` para no comprometer el directorio principal de la aplicación.
