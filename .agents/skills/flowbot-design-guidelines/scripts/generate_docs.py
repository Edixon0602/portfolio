import os
from datetime import datetime

def generate_design_doc():
    # Obtener el directorio actual del script
    script_dir = os.path.dirname(os.path.abspath(__file__))
    
    # Definir la ruta del directorio de salida (docs_output) en la carpeta de la skill
    output_dir = os.path.join(script_dir, '..', 'docs_output')
    
    # Crear el directorio si no existe
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)

    # Definir el nombre del archivo con la fecha actual
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    doc_path = os.path.join(output_dir, f'design_guidelines_{timestamp}.md')
    
    # Ruta del logo de FlowBot
    logo_path = os.path.abspath(os.path.join(script_dir, '..', '..', '..', 'public', 'img', 'logos', 'SF-NOMBRE.png'))
    # Asegurarnos de que el formato de la ruta sea correcto para HTML (reemplazar \ por /)
    logo_path_html = "file:///" + logo_path.replace("\\", "/")
    
    content = f"""<div align="center">
    <img src="{logo_path_html}" alt="FlowBot Logo" width="250"/>
</div>

# Documentación de Diseño de FlowBot

Este documento detalla los lineamientos técnicos y visuales para el desarrollo de la interfaz de usuario en FlowBot.
Ha sido generado automáticamente mediante Python.

## Tecnologías Principales
- **CSS Framework**: Tailwind CSS (v4)
- **Compilador**: Vite
- **Arquitectura**: Basado en componentes, orientado a diseño "Mobile-First"

## Reglas de Estilos Generales
1. **Paleta de Colores**: Utilizar la paleta oficial definida en la configuración principal. Se prohíbe el uso de colores en línea fuera de la gama.
2. **Tipografía**: Mantener jerarquía clara utilizando los tamaños estándar de Tailwind (`text-sm`, `text-base`, `text-lg`, `text-xl`, etc.).
3. **Espaciado**: Uso consistente de márgenes y paddings basados en la escala estándar de Tailwind (ej. `m-4`, `p-6`).

## Accesibilidad (a11y)
- Todo elemento interactivo debe incluir atributos visuales para estados de `:hover`, `:focus` y `:active`.
- Contrastes mínimos aprobados (WCAG AA).

<br>
<i>Documento generado el: {datetime.now().strftime("%Y-%m-%d %H:%M:%S")}</i>
"""

    # Escribir el documento
    with open(doc_path, 'w', encoding='utf-8') as f:
        f.write(content)

    print(f"Documento generado exitosamente en: {doc_path}")

if __name__ == "__main__":
    print("Iniciando la generación de documentos de diseño...")
    generate_design_doc()
