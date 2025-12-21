#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Extract images from PDF files in the jiamei rc folder
"""
import os
import sys
from pathlib import Path

# Fix Windows console encoding
if sys.platform == 'win32':
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8')

try:
    from pdf2image import convert_from_path
    from PIL import Image
except ImportError:
    print("Installing required packages...")
    os.system(f"{sys.executable} -m pip install pdf2image pillow")
    from pdf2image import convert_from_path
    from PIL import Image

def extract_pdf_images(pdf_path, output_dir, prefix):
    """Extract images from a PDF file"""
    try:
        pdf_name = str(pdf_path.name)
        print(f"Processing: {pdf_name}")
        # Convert PDF pages to images
        images = convert_from_path(str(pdf_path), dpi=150)
        
        # Save each page as an image
        for i, image in enumerate(images, start=1):
            output_path = output_dir / f"{prefix}_page_{i:02d}.png"
            image.save(str(output_path), "PNG")
            print(f"  Saved: {output_path.name}")
        
        return len(images)
    except Exception as e:
        print(f"Error processing PDF: {str(e)}")
        return 0

def main():
    # Get the project root (parent of scripts directory)
    script_dir = Path(__file__).parent
    project_root = script_dir.parent
    pdf_dir = project_root / "public" / "jiamei rc"
    output_dir = pdf_dir
    
    if not pdf_dir.exists():
        print(f"Directory not found: {pdf_dir}")
        return
    
    # Find all PDF files
    pdf_files = list(pdf_dir.glob("*.pdf"))
    
    if not pdf_files:
        print("No PDF files found")
        return
    
    print(f"Found {len(pdf_files)} PDF file(s)")
    
    total_pages = 0
    for pdf_file in pdf_files:
        # Create prefix from filename (remove .pdf extension)
        prefix = pdf_file.stem.replace(" ", "_").replace("(", "").replace(")", "")
        # Limit prefix length
        if len(prefix) > 30:
            prefix = prefix[:30]
        
        pages = extract_pdf_images(pdf_file, output_dir, prefix)
        total_pages += pages
    
    print(f"\nExtracted {total_pages} page(s) total")

if __name__ == "__main__":
    main()

