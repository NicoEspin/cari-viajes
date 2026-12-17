"""Build the editable questionnaire from its Markdown source with python-docx."""

from pathlib import Path
import re

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor
from docx.opc.constants import RELATIONSHIP_TYPE as RT


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "docs/seo/cuestionario-cari.md"
OUTPUT = SOURCE.with_suffix(".docx")


def add_inline(paragraph, text):
    for index, part in enumerate(re.split(r"\*\*(.*?)\*\*", text)):
        if not part:
            continue
        if index % 2:
            paragraph.add_run(part).bold = True
            continue
        for segment in re.split(r"(https://\S+)", part):
            if segment.startswith("https://"):
                relationship = paragraph.part.relate_to(segment, RT.HYPERLINK, is_external=True)
                hyperlink = OxmlElement("w:hyperlink")
                hyperlink.set(qn("r:id"), relationship)
                run = OxmlElement("w:r")
                properties = OxmlElement("w:rPr")
                style = OxmlElement("w:rStyle")
                style.set(qn("w:val"), "Hyperlink")
                properties.append(style)
                run.append(properties)
                value = OxmlElement("w:t")
                value.text = segment
                run.append(value)
                hyperlink.append(run)
                paragraph._p.append(hyperlink)
            else:
                paragraph.add_run(segment)


document = Document()
section = document.sections[0]
section.page_width = Inches(8.5)
section.page_height = Inches(11)
section.top_margin = section.bottom_margin = Inches(1)
section.left_margin = section.right_margin = Inches(1)

for name in ["Normal", "Title", "Heading 1", "Heading 2", "List Bullet", "List Number", "Footer"]:
    style = document.styles[name]
    style.font.name = "Times New Roman"
    style.font.color.rgb = RGBColor(0, 0, 0)
    for fonts in style.element.xpath(".//w:rFonts"):
        for attribute in ["asciiTheme", "hAnsiTheme", "eastAsiaTheme", "cstheme"]:
            fonts.attrib.pop(qn(f"w:{attribute}"), None)

normal = document.styles["Normal"]
normal.font.size = Pt(12)
normal.paragraph_format.line_spacing = 1.1
normal.paragraph_format.space_after = Pt(6)
normal.paragraph_format.widow_control = True
document.styles["Title"].font.size = Pt(18)
for border in document.styles["Title"].element.xpath("./w:pPr/w:pBdr/w:bottom"):
    border.set(qn("w:val"), "nil")
for name, size in [("Heading 1", 15), ("Heading 2", 13)]:
    style = document.styles[name]
    style.font.size = Pt(size)
    style.font.bold = True
    style.paragraph_format.space_before = Pt(14)
    style.paragraph_format.space_after = Pt(6)
    style.paragraph_format.keep_with_next = True

blocks = SOURCE.read_text(encoding="utf-8").strip().split("\n\n")
question_count = 0
for index, block in enumerate(blocks):
    text = block.replace("\n", " ")
    if block.startswith("# "):
        document.add_paragraph(text[2:], "Title")
    elif block.startswith("## "):
        document.add_heading(text[3:], level=1)
    elif block.startswith("- ") or re.match(r"\d+\. ", block):
        for line in block.splitlines():
            numbered = bool(re.match(r"\d+\. ", line))
            paragraph = document.add_paragraph(style="List Number" if numbered else "List Bullet")
            add_inline(paragraph, re.sub(r"^(?:- |\d+\. )", "", line))
    else:
        paragraph = document.add_paragraph()
        add_inline(paragraph, text)
        if text.startswith("**") and text.endswith("**"):
            paragraph.paragraph_format.keep_with_next = True
        if index + 1 < len(blocks) and blocks[index + 1].startswith("Respuesta:"):
            paragraph.paragraph_format.keep_with_next = True
        if text.startswith("Respuesta:"):
            question_count += 1
            paragraph.paragraph_format.space_after = Pt(12)
            for run in paragraph.runs:
                run.italic = True
                run.font.color.rgb = RGBColor.from_string("555555")

footer = section.footer.paragraphs[0]
footer.alignment = WD_ALIGN_PARAGRAPH.CENTER
footer.add_run("Cari Turismo, cuestionario de contenidos. Página ")
field = OxmlElement("w:fldSimple")
field.set(qn("w:instr"), "PAGE")
footer._p.append(field)
document.core_properties.title = "Cari Turismo: tu voz, tus experiencias"
document.core_properties.subject = "Cuestionario para completar la marca y las 12 experiencias actuales"
document.core_properties.author = ""
document.save(OUTPUT)

saved = Document(OUTPUT)
assert len(saved.part.rels) >= 12, "Expected links to the current excursion pages"
assert question_count == sum(p.text.startswith("Respuesta:") for p in saved.paragraphs)
assert all(slug in SOURCE.read_text(encoding="utf-8") for slug in [
    "city-tour-lacustre", "bar-de-hielo", "aerosilla", "city-bus-turistico-grupos",
    "valle-de-punilla", "tren-de-las-sierras", "dique-los-molinos-villa-general-belgrano",
    "la-cumbrecita-villa-general-belgrano", "7-cascadas", "altas-cumbres-tuneles",
    "cascada-escondida", "traslados-especiales",
])
print(f"Created {OUTPUT.name}: {question_count} answer spaces, 12 experience sections.")
