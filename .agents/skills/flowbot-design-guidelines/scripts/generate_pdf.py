import os
import glob
from markdown_pdf import MarkdownPdf, Section

def md_to_pdf():
    script_dir = os.path.dirname(os.path.abspath(__file__))
    output_dir = os.path.join(script_dir, '..', 'docs_output')
    
    # Buscar el archivo markdown de diseño más reciente
    md_files = glob.glob(os.path.join(output_dir, 'design_guidelines_*.md'))
    if not md_files:
        print("No se encontró ningún documento Markdown de lineamientos de diseño.")
        return
        
    latest_md = max(md_files, key=os.path.getmtime)
    
    with open(latest_md, 'r', encoding='utf-8') as f:
        md_content = f.read()

    pdf_path = latest_md.replace('.md', '.pdf')
    
    pdf = MarkdownPdf(toc_level=0)
    pdf.add_section(Section(md_content))
    pdf.save(pdf_path)
    
    print(f"PDF generado exitosamente en: {os.path.abspath(pdf_path)}")

if __name__ == "__main__":
    md_to_pdf()
