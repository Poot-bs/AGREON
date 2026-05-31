from docx import Document
from docx.shared import Pt, Inches
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.style import WD_STYLE_TYPE
from pathlib import Path
import re
from textwrap import wrap

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:
    Image = None

BASE_DIR = Path(__file__).resolve().parent
MD_PATH = BASE_DIR / "AGREON-Project-Book.md"
OUTPUT_PATH = BASE_DIR / "AGREON-Project-Book.docx"
IMAGE_DIR = BASE_DIR / "images"

BODY_FONT = "Aptos"
HEADING_FONT = "Cambria"
CODE_FONT = "Consolas"

INLINE_PATTERN = re.compile(r"(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)")


def set_style_font(style, name, size_pt):
    style.font.name = name
    style.font.size = Pt(size_pt)
    rpr = style.element.get_or_add_rPr()
    rfonts = rpr.get_or_add_rFonts()
    rfonts.set(qn("w:ascii"), name)
    rfonts.set(qn("w:hAnsi"), name)


def apply_styles(doc):
    set_style_font(doc.styles["Normal"], BODY_FONT, 11)
    set_style_font(doc.styles["Title"], HEADING_FONT, 28)
    set_style_font(doc.styles["Subtitle"], HEADING_FONT, 14)
    set_style_font(doc.styles["Heading 1"], HEADING_FONT, 18)
    set_style_font(doc.styles["Heading 2"], HEADING_FONT, 14)
    set_style_font(doc.styles["Heading 3"], HEADING_FONT, 12)
    set_style_font(doc.styles["Heading 4"], HEADING_FONT, 11)

    if "Caption" not in [style.name for style in doc.styles]:
        caption_style = doc.styles.add_style("Caption", WD_STYLE_TYPE.PARAGRAPH)
        set_style_font(caption_style, BODY_FONT, 9)


def extract_metadata(lines):
    title = "AGREON"
    subtitle = "AI-Powered Smart Agriculture Ecosystem"
    doc_ref = ""
    classification = ""
    issue_date = ""
    authors = ""
    tagline = ""
    take_tagline = False

    for line in lines:
        if line.startswith("# "):
            raw_title = line[2:].strip()
            if ":" in raw_title:
                title, subtitle = [part.strip() for part in raw_title.split(":", 1)]
            else:
                title = raw_title
            continue
        if line.startswith("**Document Reference:**"):
            doc_ref = line.split("**Document Reference:**", 1)[1].strip()
        elif line.startswith("**Classification:**"):
            classification = line.split("**Classification:**", 1)[1].strip()
        elif line.startswith("**Date of Issue:**"):
            issue_date = line.split("**Date of Issue:**", 1)[1].strip()
        elif line.startswith("**Authors:**"):
            authors = line.split("**Authors:**", 1)[1].strip()
        elif "**Tagline:**" in line:
            take_tagline = True
        elif take_tagline and line.strip().startswith(">"):
            tagline = line.strip().lstrip("> ").strip().strip("\"")
            take_tagline = False

    return {
        "title": title,
        "subtitle": subtitle,
        "doc_ref": doc_ref,
        "classification": classification,
        "issue_date": issue_date,
        "authors": authors,
        "tagline": tagline,
    }


def first_image_prompt(lines):
    for line in lines:
        match = re.search(r"\*\*Image (?:Generation )?Prompt:\*\* `(.+?)`", line)
        if match:
            return match.group(1)
    return ""


def generate_placeholder_image(path, title, prompt, index):
    if Image is None:
        return None

    width, height = 1600, 900
    palettes = [
        ((10, 22, 44), (12, 86, 110)),
        ((15, 28, 22), (34, 119, 85)),
        ((21, 24, 48), (59, 92, 155)),
        ((28, 18, 28), (90, 60, 140)),
        ((20, 20, 20), (60, 120, 120)),
    ]
    color_a, color_b = palettes[index % len(palettes)]

    base = Image.new("RGB", (width, height), color_a)
    draw = ImageDraw.Draw(base)
    for y in range(height):
        ratio = y / float(height - 1)
        r = int(color_a[0] + (color_b[0] - color_a[0]) * ratio)
        g = int(color_a[1] + (color_b[1] - color_a[1]) * ratio)
        b = int(color_a[2] + (color_b[2] - color_a[2]) * ratio)
        draw.line([(0, y), (width, y)], fill=(r, g, b))

    overlay = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    overlay_draw = ImageDraw.Draw(overlay)
    overlay_draw.rectangle([(60, 60), (width - 60, height - 60)], outline=(255, 255, 255, 60), width=2)
    overlay_draw.rectangle([(80, 80), (width - 80, height - 80)], outline=(255, 255, 255, 30), width=1)
    base = Image.alpha_composite(base.convert("RGBA"), overlay)

    title_text = title or "AGREON Visual"
    prompt_text = prompt.strip()
    prompt_lines = wrap(prompt_text, width=70)[:6]

    font_title = None
    font_body = None
    try:
        font_title = ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", 44)
        font_body = ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 24)
    except OSError:
        font_title = ImageFont.load_default()
        font_body = ImageFont.load_default()

    text_draw = ImageDraw.Draw(base)
    text_draw.text((90, 90), title_text, font=font_title, fill=(240, 244, 248))
    y = 160
    for line in prompt_lines:
        text_draw.text((90, y), line, font=font_body, fill=(220, 228, 236))
        y += 32

    base.convert("RGB").save(path, "PNG")
    return path


def ensure_image(index, title, prompt):
    IMAGE_DIR.mkdir(exist_ok=True)
    filename = f"figure-{index:02d}.png"
    path = IMAGE_DIR / filename
    generate_placeholder_image(path, title, prompt, index)
    return path


def add_cover_page(doc, meta, cover_prompt):
    title_p = doc.add_paragraph(meta["title"], style="Title")
    title_p.alignment = WD_ALIGN_PARAGRAPH.CENTER

    subtitle_p = doc.add_paragraph(meta["subtitle"], style="Subtitle")
    subtitle_p.alignment = WD_ALIGN_PARAGRAPH.CENTER

    if meta["tagline"]:
        tagline_p = doc.add_paragraph(meta["tagline"])
        tagline_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        tagline_p.runs[0].italic = True

    if cover_prompt:
        image_path = ensure_image(1, "Cover Concept", cover_prompt)
        pic = doc.add_picture(str(image_path), width=Inches(6.3))
        pic._inline.graphic.graphicData.pic.nvPicPr.cNvPr.name = "Cover"
        doc.paragraphs[-1].alignment = WD_ALIGN_PARAGRAPH.CENTER

    if meta["doc_ref"]:
        doc_ref_p = doc.add_paragraph(f"Document Reference: {meta['doc_ref']}")
        doc_ref_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    if meta["classification"]:
        class_p = doc.add_paragraph(f"Classification: {meta['classification']}")
        class_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    if meta["issue_date"]:
        date_p = doc.add_paragraph(f"Date of Issue: {meta['issue_date']}")
        date_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    if meta["authors"]:
        auth_p = doc.add_paragraph(f"Authors: {meta['authors']}")
        auth_p.alignment = WD_ALIGN_PARAGRAPH.CENTER

    doc.add_page_break()


def add_toc(doc):
    doc.add_heading("Table of Contents", level=1)
    paragraph = doc.add_paragraph()
    fld = OxmlElement("w:fldSimple")
    fld.set(qn("w:instr"), "TOC \\\"1-3\\\" \\h \\z \\u")
    paragraph._p.append(fld)
    doc.add_page_break()


def add_formatted_runs(paragraph, text):
    parts = re.split(INLINE_PATTERN, text)
    for part in parts:
        if not part:
            continue
        if part.startswith("**") and part.endswith("**"):
            run = paragraph.add_run(part[2:-2])
            run.bold = True
        elif part.startswith("*") and part.endswith("*"):
            run = paragraph.add_run(part[1:-1])
            run.italic = True
        elif part.startswith("`") and part.endswith("`"):
            run = paragraph.add_run(part[1:-1])
            run.font.name = CODE_FONT
            run.font.size = Pt(10)
        else:
            paragraph.add_run(part)


def is_table_separator(line):
    if "|" not in line:
        return False
    stripped = line.replace("|", "").strip()
    return stripped and all(ch in "-: " for ch in stripped)


def split_table_row(line):
    return [cell.strip() for cell in line.strip().strip("|").split("|")]


def add_table(doc, header, rows):
    table = doc.add_table(rows=1, cols=len(header))
    table.style = "Table Grid"
    header_cells = table.rows[0].cells
    for idx, text in enumerate(header):
        header_cells[idx].text = text
        for run in header_cells[idx].paragraphs[0].runs:
            run.bold = True
    for row in rows:
        cells = table.add_row().cells
        for idx, text in enumerate(row):
            cells[idx].text = text
    return table


def build_document(doc, lines):
    in_code = False
    skip_intro = True
    figure_index = 2
    current_heading = ""
    seen_first_chapter = False

    i = 0
    while i < len(lines):
        raw_line = lines[i]
        line = raw_line.rstrip()

        if line.startswith("## CHAPTER"):
            skip_intro = False

        if skip_intro:
            i += 1
            continue

        if line.strip().startswith("```"):
            in_code = not in_code
            i += 1
            continue

        if in_code:
            p = doc.add_paragraph()
            run = p.add_run(line)
            run.font.name = CODE_FONT
            run.font.size = Pt(9)
            i += 1
            continue

        if not line.strip():
            doc.add_paragraph("")
            i += 1
            continue

        image_match = re.search(r"\*\*Image (?:Generation )?Prompt:\*\* `(.+?)`", line)
        if image_match:
            prompt = image_match.group(1)
            image_path = ensure_image(figure_index, current_heading, prompt)
            pic = doc.add_picture(str(image_path), width=Inches(6.3))
            pic._inline.graphic.graphicData.pic.nvPicPr.cNvPr.name = f"Figure {figure_index}"
            doc.paragraphs[-1].alignment = WD_ALIGN_PARAGRAPH.CENTER
            caption = doc.add_paragraph(f"Figure {figure_index}. {current_heading} visual concept")
            caption.style = "Caption"
            caption.alignment = WD_ALIGN_PARAGRAPH.CENTER
            figure_index += 1
            i += 1
            continue

        if line.strip().startswith("#### Suggested AI-Generated Image Specification"):
            i += 1
            continue

        if line.strip().startswith("* **Placement") or line.strip().startswith("* **Illustration"):
            i += 1
            continue

        if line.startswith("---"):
            doc.add_paragraph("")
            i += 1
            continue

        if i + 1 < len(lines) and "|" in line and is_table_separator(lines[i + 1]):
            header = split_table_row(line)
            i += 2
            rows = []
            while i < len(lines) and "|" in lines[i] and lines[i].strip():
                rows.append(split_table_row(lines[i]))
                i += 1
            add_table(doc, header, rows)
            continue

        if line.startswith("#### "):
            current_heading = line[5:].strip()
            doc.add_heading(current_heading, level=3)
            i += 1
            continue
        if line.startswith("### "):
            current_heading = line[4:].strip()
            doc.add_heading(current_heading, level=2)
            i += 1
            continue
        if line.startswith("## "):
            heading = line[3:].strip()
            current_heading = heading
            if heading.startswith("CHAPTER"):
                if seen_first_chapter:
                    doc.add_page_break()
                else:
                    seen_first_chapter = True
            doc.add_heading(heading, level=1)
            i += 1
            continue
        if line.startswith("# "):
            current_heading = line[2:].strip()
            doc.add_heading(current_heading, level=1)
            i += 1
            continue

        if line.startswith("> "):
            p = doc.add_paragraph()
            add_formatted_runs(p, line[2:])
            for run in p.runs:
                run.italic = True
            i += 1
            continue

        if re.match(r"^\d+\.\s", line):
            p = doc.add_paragraph(style="List Number")
            add_formatted_runs(p, re.sub(r"^\d+\.\s", "", line))
            i += 1
            continue

        if line.startswith("- ") or line.startswith("* "):
            p = doc.add_paragraph(style="List Bullet")
            add_formatted_runs(p, line[2:])
            i += 1
            continue

        p = doc.add_paragraph()
        add_formatted_runs(p, line)
        i += 1


def main():
    lines = MD_PATH.read_text(encoding="utf-8").splitlines()
    meta = extract_metadata(lines)
    cover_prompt = first_image_prompt(lines)

    doc = Document()
    apply_styles(doc)
    add_cover_page(doc, meta, cover_prompt)
    add_toc(doc)
    build_document(doc, lines)

    doc.save(OUTPUT_PATH)
    print(str(OUTPUT_PATH))


if __name__ == "__main__":
    main()
