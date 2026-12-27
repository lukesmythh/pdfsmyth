// Original editorial guidance, separate from PDF processing interfaces.
export const guides = {
  "edit-pdf-text": [
    "Edit PDF text in English and Bengali",
    "Correct editable text in a PDF using English or Bengali fonts and phonetic input.",
    "Correct a spelling error in a school notice without rebuilding the entire document.",
    "Select editable text; choose Noto Sans Bengali or Noto Serif Bengali for Bangla; enable phonetic input and type amar nam followed by a space; export and reopen the PDF.",
    "Scanned pages need OCR first. Original fonts may be unavailable, and changed text may reflow.",
    "ocr-pdf,edit-pdf"
  ],
  "merge-pdf": [
    "Combine PDF files in order",
    "Merge complete PDF files or selected pages into one document.",
    "Combine an application, supporting certificates and attachments in submission order.",
    "Select PDFs; arrange files or individual pages; specify ranges if needed; merge and inspect section boundaries.",
    "Check bookmarks, forms and signatures after merging; password protection may need to be reapplied.",
    "split-pdf,organize-pdf"
  ],
  "split-pdf": [
    "Separate PDF pages",
    "Split a PDF into smaller documents or selected page ranges.",
    "Separate chapters of a long handbook for distribution.",
    "Open the PDF; choose the available split mode or ranges; run the tool; inspect the resulting page counts.",
    "Printed page labels can differ from PDF page positions.",
    "extract-pages,merge-pdf"
  ],
  "compress-pdf": [
    "Reduce PDF file size",
    "Compress a PDF for sharing while checking document readability.",
    "Prepare a scanned application for an upload limit.",
    "Open the PDF; choose available compression settings; process the file; compare size and legibility.",
    "A specific size is not guaranteed; fine print and images can lose quality.",
    "compress-pdf-for-email,ocr-pdf"
  ],
  "ocr-pdf": [
    "Make scanned PDF text searchable",
    "Recognize text in scanned PDF pages with OCR.",
    "Make a scanned notice searchable for names or dates.",
    "Open the scanned PDF; select the appropriate recognition language if available; run OCR; search for a known word in the output.",
    "Recognition errors are common with blurred scans and complex layouts; verify names and numbers.",
    "deskew-pdf,pdf-to-text"
  ],
  "pdf-to-word": [
    "Convert PDF to Word",
    "Convert PDF content to a Word document for further editing.",
    "Reuse text from a document when the original Word file is unavailable.",
    "Select the PDF; run conversion; open the result in a word processor; compare tables and paragraphs.",
    "Complex layouts and scanned text may not convert accurately.",
    "ocr-pdf,word-to-pdf"
  ],
  "jpg-to-pdf": [
    "Convert JPG images to PDF",
    "Combine JPG images into a PDF document.",
    "Package photographed receipts into one attachment.",
    "Select JPG images; arrange them and choose available page settings; convert; inspect orientation and margins.",
    "Image resolution limits readability; conversion does not recognize text.",
    "image-to-pdf,ocr-pdf"
  ],
  "protect-pdf": [
    "Password protect a PDF",
    "Add password protection to a PDF before sharing.",
    "Protect a confidential attachment and communicate the password separately.",
    "Select the PDF; choose available protection settings; enter a strong password; export and test opening the result.",
    "Keep the password safely; encryption does not prevent an authorized recipient from copying information.",
    "unlock-pdf,change-permissions"
  ],
  "unlock-pdf": [
    "Unlock an authorized PDF",
    "Remove password protection from a PDF you are authorized to modify.",
    "Prepare your own protected document for a workflow that requires an unencrypted file.",
    "Select the PDF; provide the password when required; process and verify the output.",
    "This is not a password recovery tool. Only modify files you are authorized to access.",
    "protect-pdf,merge-pdf"
  ],
  "organize-pdf": [
    "Organize PDF pages",
    "Reorder and organize pages in a PDF.",
    "Put scanned application pages back into their intended sequence.",
    "Open the PDF; inspect thumbnails; arrange pages using available controls; export and check the sequence.",
    "Check page references and signatures after rearranging.",
    "rotate-pdf,delete-pages"
  ],
  "pdf-to-jpg": [
    "Convert PDF pages to JPG",
    "Render PDF pages as JPG images.",
    "Create image previews of a brochure for sharing.",
    "Open the PDF; choose available page and quality settings; convert; inspect the images.",
    "JPG is lossy and does not preserve selectable PDF text.",
    "jpg-to-pdf,pdf-to-png"
  ],
  "word-to-pdf": [
    "Convert Word documents to PDF",
    "Create a PDF from a Word document.",
    "Share a finalized letter with a consistent page layout.",
    "Select the Word file; convert; open the PDF and compare page breaks and fonts.",
    "Missing fonts and complex Word features can change layout.",
    "pdf-to-word,merge-pdf"
  ],
  "add-attachments": [
    "Attach supporting files",
    "Attach supporting files using the available PDF utility.",
    "Package supplementary files inside a PDF.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Check attachments in a viewer that supports embedded files.",
    "organize-pdf,edit-pdf-text"
  ],
  "add-blank-page": [
    "Insert blank pages",
    "Insert blank pages using the available PDF utility.",
    "Separate sections or prepare duplex printing.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Check insertion positions and page count.",
    "organize-pdf,edit-pdf-text"
  ],
  "add-page-labels": [
    "Set PDF page labels",
    "Set PDF page labels using the available PDF utility.",
    "Label introductory pages with Roman numerals.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Labels do not change physical page order.",
    "organize-pdf,edit-pdf-text"
  ],
  "add-stamps": [
    "Stamp PDF pages",
    "Stamp PDF pages using the available PDF utility.",
    "Mark a draft or reviewed copy.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Check stamp position and visibility.",
    "organize-pdf,edit-pdf-text"
  ],
  "add-watermark": [
    "Watermark PDF pages",
    "Watermark PDF pages using the available PDF utility.",
    "Mark a draft with a visible notice.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Watermarks are not access controls.",
    "organize-pdf,edit-pdf-text"
  ],
  "adjust-colors": [
    "Adjust PDF colors",
    "Adjust PDF colors using the available PDF utility.",
    "Improve the appearance of a difficult-to-read page.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Check contrast and color fidelity.",
    "organize-pdf,edit-pdf-text"
  ],
  "alternate-merge": [
    "Interleave PDF pages",
    "Interleave PDF pages using the available PDF utility.",
    "Combine separately scanned front and back pages.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Check scan direction and unequal page counts.",
    "organize-pdf,edit-pdf-text"
  ],
  "background-color": [
    "Change PDF background color",
    "Change PDF background color using the available PDF utility.",
    "Prepare a document with a different background.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Check contrast and existing opaque page content.",
    "organize-pdf,edit-pdf-text"
  ],
  "bates-numbering": [
    "Apply Bates numbering",
    "Apply Bates numbering using the available PDF utility.",
    "Assign sequential identifiers to a document collection.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Verify starting number and uniqueness across files.",
    "organize-pdf,edit-pdf-text"
  ],
  "bmp-to-pdf": [
    "Convert BMP to PDF",
    "Create PDF documents from bitmap images.",
    "Prepare bitmap images for document sharing or printing.",
    "Select the BMP file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "bookmark": [
    "Manage PDF bookmarks",
    "Manage PDF bookmarks using the available PDF utility.",
    "Create navigation for a long handbook.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Check destination pages after changes.",
    "organize-pdf,edit-pdf-text"
  ],
  "cbz-to-pdf": [
    "Convert CBZ to PDF",
    "Create PDF documents from comic book archives.",
    "Prepare comic book archives for document sharing or printing.",
    "Select the CBZ file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "change-permissions": [
    "Change PDF permissions",
    "Change PDF permissions using the available PDF utility.",
    "Adjust allowed operations on an authorized document.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Viewer enforcement varies; permissions are not a guarantee.",
    "organize-pdf,edit-pdf-text"
  ],
  "combine-single-page": [
    "Combine pages onto one page",
    "Combine pages onto one page using the available PDF utility.",
    "Create a continuous reference sheet.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Very long pages may be impractical to print.",
    "organize-pdf,edit-pdf-text"
  ],
  "compare-pdfs": [
    "Compare PDF documents",
    "Compare PDF documents using the available PDF utility.",
    "Review two versions of a contract.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Visual differences do not establish legal equivalence.",
    "organize-pdf,edit-pdf-text"
  ],
  "compress-pdf-for-email": [
    "Compress PDF for email",
    "Reduce PDF size for email attachments.",
    "Prepare a document for an attachment or submission size limit.",
    "Select the PDF; adjust available compression settings; process the document; compare actual size and readability.",
    "Target size is not guaranteed; image quality may decrease.",
    "compress-pdf,split-pdf"
  ],
  "compress-pdf-to-100kb": [
    "Compress PDF toward 100KB",
    "Reduce PDF size toward a 100KB target.",
    "Prepare a document for an attachment or submission size limit.",
    "Select the PDF; adjust available compression settings; process the document; compare actual size and readability.",
    "Target size is not guaranteed; image quality may decrease.",
    "compress-pdf,split-pdf"
  ],
  "compress-pdf-to-1mb": [
    "Compress PDF toward 1MB",
    "Reduce PDF size toward a 1MB target.",
    "Prepare a document for an attachment or submission size limit.",
    "Select the PDF; adjust available compression settings; process the document; compare actual size and readability.",
    "Target size is not guaranteed; image quality may decrease.",
    "compress-pdf,split-pdf"
  ],
  "compress-pdf-to-200kb": [
    "Compress PDF toward 200KB",
    "Reduce PDF size toward a 200KB target.",
    "Prepare a document for an attachment or submission size limit.",
    "Select the PDF; adjust available compression settings; process the document; compare actual size and readability.",
    "Target size is not guaranteed; image quality may decrease.",
    "compress-pdf,split-pdf"
  ],
  "compress-pdf-to-2mb": [
    "Compress PDF toward 2MB",
    "Reduce PDF size toward a 2MB target.",
    "Prepare a document for an attachment or submission size limit.",
    "Select the PDF; adjust available compression settings; process the document; compare actual size and readability.",
    "Target size is not guaranteed; image quality may decrease.",
    "compress-pdf,split-pdf"
  ],
  "compress-pdf-to-500kb": [
    "Compress PDF toward 500KB",
    "Reduce PDF size toward a 500KB target.",
    "Prepare a document for an attachment or submission size limit.",
    "Select the PDF; adjust available compression settings; process the document; compare actual size and readability.",
    "Target size is not guaranteed; image quality may decrease.",
    "compress-pdf,split-pdf"
  ],
  "crop-pdf": [
    "Crop PDF pages",
    "Crop PDF pages using the available PDF utility.",
    "Trim excessive page margins.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Cropping may hide rather than remove underlying content.",
    "organize-pdf,edit-pdf-text"
  ],
  "csv-to-pdf": [
    "Convert CSV to PDF",
    "Create PDF documents from comma-separated tables.",
    "Prepare comma-separated tables for document sharing or printing.",
    "Select the CSV file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "delete-pages": [
    "Delete PDF pages",
    "Delete PDF pages using the available PDF utility.",
    "Remove unwanted duplicate pages.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Verify remaining page order and references.",
    "organize-pdf,edit-pdf-text"
  ],
  "deskew-pdf": [
    "Straighten scanned PDF pages",
    "Straighten scanned PDF pages using the available PDF utility.",
    "Correct tilted scans before OCR.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Check edges and fine text after correction.",
    "organize-pdf,edit-pdf-text"
  ],
  "digital-sign-pdf": [
    "Digitally sign a PDF",
    "Digitally sign a PDF using the available PDF utility.",
    "Apply a certificate-based signature.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Use a trusted certificate and protect private keys.",
    "organize-pdf,edit-pdf-text"
  ],
  "divide-pages": [
    "Divide PDF pages",
    "Divide PDF pages using the available PDF utility.",
    "Separate two-page scans into individual pages.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Check reading order and content near the division.",
    "organize-pdf,edit-pdf-text"
  ],
  "duplex-collate": [
    "Collate duplex scans",
    "Collate duplex scans using the available PDF utility.",
    "Reassemble separately scanned sides.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Check orientation and front/back sequence.",
    "organize-pdf,edit-pdf-text"
  ],
  "edit-attachments": [
    "Manage PDF attachments",
    "Manage PDF attachments using the available PDF utility.",
    "Update supplementary embedded files.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Verify attachment names and contents.",
    "organize-pdf,edit-pdf-text"
  ],
  "edit-metadata": [
    "Edit PDF metadata",
    "Edit PDF metadata using the available PDF utility.",
    "Correct document title or author information.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Metadata changes do not alter visible page text.",
    "organize-pdf,edit-pdf-text"
  ],
  "edit-pdf": [
    "Annotate and edit PDF pages",
    "Annotate and edit PDF pages using the available PDF utility.",
    "Add visible notes or markings to a document.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Use Edit PDF Text for existing text replacement.",
    "organize-pdf,edit-pdf-text"
  ],
  "email-to-pdf": [
    "Convert EMAIL to PDF",
    "Create PDF documents from email messages.",
    "Prepare email messages for document sharing or printing.",
    "Select the EMAIL file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "epub-to-pdf": [
    "Convert EPUB to PDF",
    "Create PDF documents from epub ebooks.",
    "Prepare epub ebooks for document sharing or printing.",
    "Select the EPUB file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "excel-to-pdf": [
    "Convert EXCEL to PDF",
    "Create PDF documents from excel spreadsheets.",
    "Prepare excel spreadsheets for document sharing or printing.",
    "Select the EXCEL file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "extract-attachments": [
    "Extract PDF attachments",
    "Extract PDF attachments using the available PDF utility.",
    "Retrieve embedded supporting documents.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Treat unknown attachments as potentially unsafe.",
    "organize-pdf,edit-pdf-text"
  ],
  "extract-images": [
    "Extract PDF images",
    "Extract PDF images using the available PDF utility.",
    "Retrieve embedded illustrations.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Vector artwork may not be extracted as raster images.",
    "organize-pdf,edit-pdf-text"
  ],
  "extract-pages": [
    "Extract selected PDF pages",
    "Extract selected PDF pages using the available PDF utility.",
    "Create a separate copy of relevant pages.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Verify selected page positions.",
    "organize-pdf,edit-pdf-text"
  ],
  "extract-tables": [
    "Extract PDF tables",
    "Extract PDF tables using the available PDF utility.",
    "Reuse tabular information.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Check merged cells, numbers and reading order.",
    "organize-pdf,edit-pdf-text"
  ],
  "fb2-to-pdf": [
    "Convert FB2 to PDF",
    "Create PDF documents from fictionbook ebooks.",
    "Prepare fictionbook ebooks for document sharing or printing.",
    "Select the FB2 file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "fix-page-size": [
    "Normalize PDF page sizes",
    "Normalize PDF page sizes using the available PDF utility.",
    "Prepare mixed-size pages for printing.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Scaling may affect margins and readability.",
    "organize-pdf,edit-pdf-text"
  ],
  "flatten-pdf": [
    "Flatten PDF content",
    "Flatten PDF content using the available PDF utility.",
    "Prepare a copy with fixed visible form or annotation appearances.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Keep an editable original; flattening can remove interactivity.",
    "organize-pdf,edit-pdf-text"
  ],
  "font-to-outline": [
    "Convert fonts to outlines",
    "Convert fonts to outlines using the available PDF utility.",
    "Prepare text appearance for a graphics workflow.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Outlined text may no longer be searchable or editable.",
    "organize-pdf,edit-pdf-text"
  ],
  "form-creator": [
    "Create PDF form fields",
    "Create PDF form fields using the available PDF utility.",
    "Prepare a reusable application form.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Test field names, tab order and saving in a PDF viewer.",
    "organize-pdf,edit-pdf-text"
  ],
  "form-filler": [
    "Fill PDF forms",
    "Fill PDF forms using the available PDF utility.",
    "Complete an existing interactive form.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Check saved values in another viewer.",
    "organize-pdf,edit-pdf-text"
  ],
  "header-footer": [
    "Add PDF headers and footers",
    "Add PDF headers and footers using the available PDF utility.",
    "Add recurring document identifiers.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Avoid overlapping existing page content.",
    "organize-pdf,edit-pdf-text"
  ],
  "heic-to-pdf": [
    "Convert HEIC to PDF",
    "Create PDF documents from heic photographs.",
    "Prepare heic photographs for document sharing or printing.",
    "Select the HEIC file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "image-to-pdf": [
    "Convert IMAGE to PDF",
    "Create PDF documents from images.",
    "Prepare images for document sharing or printing.",
    "Select the IMAGE file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "invert-colors": [
    "Invert PDF colors",
    "Invert PDF colors using the available PDF utility.",
    "Create an alternative visual appearance.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Check photographs and contrast after inversion.",
    "organize-pdf,edit-pdf-text"
  ],
  "json-to-pdf": [
    "Convert JSON to PDF",
    "Create PDF documents from json data.",
    "Prepare json data for document sharing or printing.",
    "Select the JSON file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "linearize-pdf": [
    "Linearize a PDF",
    "Linearize a PDF using the available PDF utility.",
    "Prepare a document for progressive web viewing.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Benefits depend on server and viewer support.",
    "organize-pdf,edit-pdf-text"
  ],
  "markdown-to-pdf": [
    "Convert MARKDOWN to PDF",
    "Create PDF documents from markdown documents.",
    "Prepare markdown documents for document sharing or printing.",
    "Select the MARKDOWN file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "mobi-to-pdf": [
    "Convert MOBI to PDF",
    "Create PDF documents from mobi ebooks.",
    "Prepare mobi ebooks for document sharing or printing.",
    "Select the MOBI file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "n-up-pdf": [
    "Arrange multiple PDF pages per sheet",
    "Arrange multiple PDF pages per sheet using the available PDF utility.",
    "Create a compact handout.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Small text may become difficult to read.",
    "organize-pdf,edit-pdf-text"
  ],
  "odg-to-pdf": [
    "Convert ODG to PDF",
    "Create PDF documents from opendocument drawings.",
    "Prepare opendocument drawings for document sharing or printing.",
    "Select the ODG file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "odp-to-pdf": [
    "Convert ODP to PDF",
    "Create PDF documents from opendocument presentations.",
    "Prepare opendocument presentations for document sharing or printing.",
    "Select the ODP file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "ods-to-pdf": [
    "Convert ODS to PDF",
    "Create PDF documents from opendocument spreadsheets.",
    "Prepare opendocument spreadsheets for document sharing or printing.",
    "Select the ODS file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "odt-to-pdf": [
    "Convert ODT to PDF",
    "Create PDF documents from opendocument text documents.",
    "Prepare opendocument text documents for document sharing or printing.",
    "Select the ODT file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "overlay-pdf": [
    "Overlay PDF pages",
    "Overlay PDF pages using the available PDF utility.",
    "Combine a template with document content.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Check alignment, transparency and page sizes.",
    "organize-pdf,edit-pdf-text"
  ],
  "page-dimensions": [
    "Inspect PDF page dimensions",
    "Inspect PDF page dimensions using the available PDF utility.",
    "Check print sizes before submission.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Page boxes can differ from visible content.",
    "organize-pdf,edit-pdf-text"
  ],
  "page-numbers": [
    "Add PDF page numbers",
    "Add PDF page numbers using the available PDF utility.",
    "Number a report consistently.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Check numbering offsets and placement.",
    "organize-pdf,edit-pdf-text"
  ],
  "pages-to-pdf": [
    "Convert PAGES to PDF",
    "Create PDF documents from apple pages documents.",
    "Prepare apple pages documents for document sharing or printing.",
    "Select the PAGES file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "pdf-booklet": [
    "Arrange PDF booklet pages",
    "Arrange PDF booklet pages using the available PDF utility.",
    "Prepare folded booklet printing.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Test duplex settings and sheet order.",
    "organize-pdf,edit-pdf-text"
  ],
  "pdf-layers": [
    "Manage PDF layers",
    "Manage PDF layers using the available PDF utility.",
    "Inspect optional content in a layered document.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Check visibility in the intended viewer.",
    "organize-pdf,edit-pdf-text"
  ],
  "pdf-multi-tool": [
    "Apply multiple PDF operations",
    "Apply multiple PDF operations using the available PDF utility.",
    "Prepare a document with several changes.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Review the effect of each operation.",
    "organize-pdf,edit-pdf-text"
  ],
  "pdf-to-bmp": [
    "Convert PDF to BMP",
    "Export PDF content as bitmap images.",
    "Reuse PDF content in a workflow that accepts bitmap images.",
    "Select the PDF file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Conversion may change layout or omit features that the destination format cannot represent.",
    "pdf-to-text,ocr-pdf"
  ],
  "pdf-to-cbz": [
    "Convert PDF to CBZ",
    "Export PDF content as comic book archives.",
    "Reuse PDF content in a workflow that accepts comic book archives.",
    "Select the PDF file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Conversion may change layout or omit features that the destination format cannot represent.",
    "pdf-to-text,ocr-pdf"
  ],
  "pdf-to-csv": [
    "Convert PDF to CSV",
    "Export PDF content as comma-separated tables.",
    "Reuse PDF content in a workflow that accepts comma-separated tables.",
    "Select the PDF file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Conversion may change layout or omit features that the destination format cannot represent.",
    "pdf-to-text,ocr-pdf"
  ],
  "pdf-to-excel": [
    "Convert PDF to EXCEL",
    "Export PDF content as excel spreadsheets.",
    "Reuse PDF content in a workflow that accepts excel spreadsheets.",
    "Select the PDF file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Conversion may change layout or omit features that the destination format cannot represent.",
    "pdf-to-text,ocr-pdf"
  ],
  "pdf-to-greyscale": [
    "Convert PDF to grayscale",
    "Convert PDF to grayscale using the available PDF utility.",
    "Prepare monochrome printing.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Colors with similar brightness may become indistinguishable.",
    "organize-pdf,edit-pdf-text"
  ],
  "pdf-to-json": [
    "Convert PDF to JSON",
    "Export PDF content as json data.",
    "Reuse PDF content in a workflow that accepts json data.",
    "Select the PDF file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Conversion may change layout or omit features that the destination format cannot represent.",
    "pdf-to-text,ocr-pdf"
  ],
  "pdf-to-markdown": [
    "Convert PDF to MARKDOWN",
    "Export PDF content as markdown documents.",
    "Reuse PDF content in a workflow that accepts markdown documents.",
    "Select the PDF file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Conversion may change layout or omit features that the destination format cannot represent.",
    "pdf-to-text,ocr-pdf"
  ],
  "pdf-to-pdfa": [
    "Convert PDF to PDFA",
    "Export PDF content as pdf/a archival documents.",
    "Reuse PDF content in a workflow that accepts pdf/a archival documents.",
    "Select the PDF file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Conversion may change layout or omit features that the destination format cannot represent.",
    "pdf-to-text,ocr-pdf"
  ],
  "pdf-to-png": [
    "Convert PDF to PNG",
    "Export PDF content as png images.",
    "Reuse PDF content in a workflow that accepts png images.",
    "Select the PDF file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Conversion may change layout or omit features that the destination format cannot represent.",
    "pdf-to-text,ocr-pdf"
  ],
  "pdf-to-svg": [
    "Convert PDF to SVG",
    "Export PDF content as svg graphics.",
    "Reuse PDF content in a workflow that accepts svg graphics.",
    "Select the PDF file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Conversion may change layout or omit features that the destination format cannot represent.",
    "pdf-to-text,ocr-pdf"
  ],
  "pdf-to-text": [
    "Convert PDF to TEXT",
    "Export PDF content as plain text.",
    "Reuse PDF content in a workflow that accepts plain text.",
    "Select the PDF file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Conversion may change layout or omit features that the destination format cannot represent.",
    "pdf-to-text,ocr-pdf"
  ],
  "pdf-to-tiff": [
    "Convert PDF to TIFF",
    "Export PDF content as tiff images.",
    "Reuse PDF content in a workflow that accepts tiff images.",
    "Select the PDF file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Conversion may change layout or omit features that the destination format cannot represent.",
    "pdf-to-text,ocr-pdf"
  ],
  "pdf-to-webp": [
    "Convert PDF to WEBP",
    "Export PDF content as webp images.",
    "Reuse PDF content in a workflow that accepts webp images.",
    "Select the PDF file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Conversion may change layout or omit features that the destination format cannot represent.",
    "pdf-to-text,ocr-pdf"
  ],
  "pdf-to-zip": [
    "Convert PDF to ZIP",
    "Export PDF content as zip archives.",
    "Reuse PDF content in a workflow that accepts zip archives.",
    "Select the PDF file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Conversion may change layout or omit features that the destination format cannot represent.",
    "pdf-to-text,ocr-pdf"
  ],
  "pdf-workflow": [
    "Build a PDF processing workflow",
    "Build a PDF processing workflow using the available PDF utility.",
    "Repeat a sequence of document operations.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Test operation order on a sample first.",
    "organize-pdf,edit-pdf-text"
  ],
  "png-to-pdf": [
    "Convert PNG to PDF",
    "Create PDF documents from png images.",
    "Prepare png images for document sharing or printing.",
    "Select the PNG file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "posterize-pdf": [
    "Tile PDF pages for poster printing",
    "Tile PDF pages for poster printing using the available PDF utility.",
    "Print a large design across smaller sheets.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Check scaling and overlap before printing.",
    "organize-pdf,edit-pdf-text"
  ],
  "powerpoint-to-pdf": [
    "Convert POWERPOINT to PDF",
    "Create PDF documents from powerpoint presentations.",
    "Prepare powerpoint presentations for document sharing or printing.",
    "Select the POWERPOINT file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "prepare-pdf-for-ai": [
    "Prepare PDF content for AI workflows",
    "Prepare PDF content for AI workflows using the available PDF utility.",
    "Improve document usability for downstream analysis.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Review sensitive content before sharing with external AI services.",
    "organize-pdf,edit-pdf-text"
  ],
  "psd-to-pdf": [
    "Convert PSD to PDF",
    "Create PDF documents from photoshop documents.",
    "Prepare photoshop documents for document sharing or printing.",
    "Select the PSD file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "pub-to-pdf": [
    "Convert PUB to PDF",
    "Create PDF documents from publisher documents.",
    "Prepare publisher documents for document sharing or printing.",
    "Select the PUB file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "rasterize-pdf": [
    "Rasterize PDF pages",
    "Rasterize PDF pages using the available PDF utility.",
    "Create image-based page appearances.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Selectable text and vector quality may be lost.",
    "organize-pdf,edit-pdf-text"
  ],
  "remove-annotations": [
    "Remove PDF annotations",
    "Remove PDF annotations using the available PDF utility.",
    "Prepare a clean review copy.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Check that required comments are retained elsewhere.",
    "organize-pdf,edit-pdf-text"
  ],
  "remove-blank-pages": [
    "Remove blank PDF pages",
    "Remove blank PDF pages using the available PDF utility.",
    "Clean a scanned document.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Inspect faint content before accepting removals.",
    "organize-pdf,edit-pdf-text"
  ],
  "remove-metadata": [
    "Remove PDF metadata",
    "Remove PDF metadata using the available PDF utility.",
    "Reduce identifying document properties.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "This is not comprehensive anonymization.",
    "organize-pdf,edit-pdf-text"
  ],
  "remove-restrictions": [
    "Remove authorized PDF restrictions",
    "Remove authorized PDF restrictions using the available PDF utility.",
    "Prepare an authorized file for editing.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Only change restrictions you have permission to remove.",
    "organize-pdf,edit-pdf-text"
  ],
  "repair-pdf": [
    "Repair a damaged PDF",
    "Repair a damaged PDF using the available PDF utility.",
    "Attempt to recover a file that fails to open.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Recovery is not guaranteed; retain the original.",
    "organize-pdf,edit-pdf-text"
  ],
  "reverse-pages": [
    "Reverse PDF page order",
    "Reverse PDF page order using the available PDF utility.",
    "Correct a reverse-order scan.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Check first and last pages after reversal.",
    "organize-pdf,edit-pdf-text"
  ],
  "rotate-custom": [
    "Rotate PDF pages by a custom angle",
    "Rotate PDF pages by a custom angle using the available PDF utility.",
    "Correct unusual page orientation.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Check clipping and page dimensions.",
    "organize-pdf,edit-pdf-text"
  ],
  "rotate-pdf": [
    "Rotate PDF pages",
    "Rotate PDF pages using the available PDF utility.",
    "Correct sideways scanned pages.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Verify every affected page orientation.",
    "organize-pdf,edit-pdf-text"
  ],
  "rtf-to-pdf": [
    "Convert RTF to PDF",
    "Create PDF documents from rich text documents.",
    "Prepare rich text documents for document sharing or printing.",
    "Select the RTF file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "sanitize-pdf": [
    "Sanitize PDF content",
    "Sanitize PDF content using the available PDF utility.",
    "Reduce unwanted document elements before sharing.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Do not assume complete redaction or malware removal.",
    "organize-pdf,edit-pdf-text"
  ],
  "scanner-effect": [
    "Apply a scanner-style appearance",
    "Apply a scanner-style appearance using the available PDF utility.",
    "Create a scan-like visual copy.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Do not use visual effects to misrepresent document authenticity.",
    "organize-pdf,edit-pdf-text"
  ],
  "sign-pdf": [
    "Add a visible PDF signature",
    "Add a visible PDF signature using the available PDF utility.",
    "Sign an authorized document visually.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "A visible signature is not necessarily a cryptographic digital signature.",
    "organize-pdf,edit-pdf-text"
  ],
  "svg-to-pdf": [
    "Convert SVG to PDF",
    "Create PDF documents from svg graphics.",
    "Prepare svg graphics for document sharing or printing.",
    "Select the SVG file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "table-of-contents": [
    "Create a PDF table of contents",
    "Create a PDF table of contents using the available PDF utility.",
    "Improve navigation in a long document.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Check headings and destination pages.",
    "organize-pdf,edit-pdf-text"
  ],
  "text-color": [
    "Change PDF text color",
    "Change PDF text color using the available PDF utility.",
    "Adjust text appearance.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Check contrast and unsupported text elements.",
    "organize-pdf,edit-pdf-text"
  ],
  "tiff-to-pdf": [
    "Convert TIFF to PDF",
    "Create PDF documents from tiff images.",
    "Prepare tiff images for document sharing or printing.",
    "Select the TIFF file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "timestamp-pdf": [
    "Timestamp a PDF",
    "Timestamp a PDF using the available PDF utility.",
    "Record document existence using a timestamp service.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Trust depends on the timestamp provider and validation.",
    "organize-pdf,edit-pdf-text"
  ],
  "txt-to-pdf": [
    "Convert TXT to PDF",
    "Create PDF documents from plain text files.",
    "Prepare plain text files for document sharing or printing.",
    "Select the TXT file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "validate-signature-pdf": [
    "Validate PDF digital signatures",
    "Validate PDF digital signatures using the available PDF utility.",
    "Inspect certificate and signature status.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Validation depends on trust chains and available revocation information.",
    "organize-pdf,edit-pdf-text"
  ],
  "view-metadata": [
    "View PDF metadata",
    "View PDF metadata using the available PDF utility.",
    "Inspect document properties.",
    "Open an appropriate PDF; review the available options and select the intended pages or settings; apply the operation; inspect the resulting document or report.",
    "Metadata can be incomplete or inaccurate.",
    "organize-pdf,edit-pdf-text"
  ],
  "vsd-to-pdf": [
    "Convert VSD to PDF",
    "Create PDF documents from visio drawings.",
    "Prepare visio drawings for document sharing or printing.",
    "Select the VSD file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "webp-to-pdf": [
    "Convert WEBP to PDF",
    "Create PDF documents from webp images.",
    "Prepare webp images for document sharing or printing.",
    "Select the WEBP file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "wpd-to-pdf": [
    "Convert WPD to PDF",
    "Create PDF documents from wordperfect documents.",
    "Prepare wordperfect documents for document sharing or printing.",
    "Select the WPD file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "wps-to-pdf": [
    "Convert WPS to PDF",
    "Create PDF documents from works documents.",
    "Prepare works documents for document sharing or printing.",
    "Select the WPS file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "xml-to-pdf": [
    "Convert XML to PDF",
    "Create PDF documents from xml data.",
    "Prepare xml data for document sharing or printing.",
    "Select the XML file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ],
  "xps-to-pdf": [
    "Convert XPS to PDF",
    "Create PDF documents from xps documents.",
    "Prepare xps documents for document sharing or printing.",
    "Select the XPS file; review available conversion options; run conversion; open the result in a compatible viewer.",
    "Fonts, layout and unsupported source features may affect the result.",
    "merge-pdf,compress-pdf"
  ]
};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function addToolGuide(html,slug,origin){
 const g=guides[slug];if(!g)return html;
 const [title,desc,use,steps,limit,related]=g;
 const full=title+' | All PDF Tools';
 html=html.replace(/<title>[\s\S]*?<\/title>/i,'<title>'+esc(full)+'</title>');
 html=html.replace(/<meta\b[^>]*(?:name|property)=["'](?:description|title|og:title|og:description|twitter:title|twitter:description)["'][^>]*>/gi,'');
 const meta=[['name','description',desc],['property','og:title',full],['property','og:description',desc],['name','twitter:title',full],['name','twitter:description',desc]].map(([k,n,v])=>'<meta '+k+'="'+n+'" content="'+esc(v)+'">').join('');
 const schema=JSON.stringify({'@context':'https://schema.org','@type':'WebApplication',name:title,url:origin+'/'+slug,description:desc,applicationCategory:'UtilitiesApplication',operatingSystem:'Web browser'}).replaceAll('<','\\u003c');
 html=html.replace('</head>',meta+'<script type="application/ld+json">'+schema+'</script></head>');
 const links=related.split(',').map(x=>'<a href="/'+x+'">'+esc(x.replaceAll('-',' '))+'</a>').join(' · ');
 const bengaliLink=slug==='edit-pdf-text'?'<p><a href="/bengali-pdf-editor">Bengali PDF editing guide</a></p>':'';
 const faq='<div style="margin-top:24px"><h3 style="font-weight:700">Frequently asked questions</h3><details><summary>When should I use this tool?</summary><p>'+esc(use)+'</p></details><details><summary>What should I check in the result?</summary><p>'+esc(limit)+'</p></details><details><summary>What if the tool fails?</summary><p>Try a smaller, non-confidential sample, confirm the file format and review the available settings. <a href="/contact">Contact support</a> with the tool name and error message if the problem continues.</p></details></div>';
 const guide='<section data-sw-tool-guide aria-label="Practical tool guide" style="box-sizing:border-box;max-width:880px;margin:24px auto;padding:24px;background:#fff;color:#243247;border:1px solid #dbe2ea;border-radius:14px;line-height:1.65;flex:none"><h2 style="font-size:1.4rem;font-weight:700">'+esc(title)+': practical guide</h2><p>'+esc(desc)+'</p><h3 style="font-weight:700;margin-top:16px">When to use this tool</h3><p>'+esc(use)+'</p><h3 style="font-weight:700;margin-top:16px">How to use it</h3><ol style="list-style:decimal;padding-left:24px">'+steps.split('; ').map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol><h3 style="font-weight:700;margin-top:16px">What should I check before sharing?</h3><p>'+esc(limit)+'</p><p style="margin-top:16px;color:#164c9c">Related tools: '+links+' · <a href="/help">Help</a></p>'+faq+'</section>';
 // The direct text editor uses a fixed workspace: place its guide on the help page instead.
 if(slug==='edit-pdf-text')return html.replace(/<\/body>/i,'<div style="font-size:12px;text-align:center;flex:none">'+bengaliLink+'</div></body>');
 return /<footer\b/i.test(html)?html.replace(/<footer\b/i,guide+'<footer'):html.replace('</body>',guide+'</body>');
}
