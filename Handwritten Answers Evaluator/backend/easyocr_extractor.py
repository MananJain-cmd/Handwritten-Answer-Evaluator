import sys
import easyocr

def extract_text(image_path):
    try:
        reader = easyocr.Reader(['en'])
        result = reader.readtext(image_path, detail=0)
        text = ' '.join(result)
        return text
    except Exception as e:
        return f"Error during OCR: {str(e)}"

if __name__ == '__main__':
    if len(sys.argv) != 2:
        print("Usage: python easyocr_extractor.py <image_path>")
        sys.exit(1)

    image_path = sys.argv[1]
    extracted_text = extract_text(image_path)
    print(extracted_text)
