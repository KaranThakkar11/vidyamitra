import pypdf
import io

def extract_text_from_pdf(pdf_file: io.BytesIO) -> str:
    reader = pypdf.PdfReader(pdf_file)
    text = ""
    for page in reader.pages:
        text += page.extract_text() + "\n"
    return text
