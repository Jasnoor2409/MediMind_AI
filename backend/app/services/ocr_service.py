import re
import io
import logging
from typing import Dict, List, Any, Tuple
from PIL import Image

logger = logging.getLogger("medimind.ocr")

class OCRService:
    """
    Modular OCR abstraction layer.
    Isolates OCR engine (EasyOCR) so it can be swapped with PaddleOCR or Tesseract
    without altering application logic.
    """
    def __init__(self):
        self.easyocr_reader = None
        self._initialize_engine()

    def _initialize_engine(self):
        try:
            import easyocr
            logger.info("Initializing EasyOCR reader...")
            self.easyocr_reader = easyocr.Reader(['en'], gpu=False)
            logger.info("EasyOCR initialized successfully.")
        except Exception as e:
            logger.warning(f"EasyOCR initialization deferred or unavailable: {e}. Will use text/regex fallback parser.")

    def extract_text_from_bytes(self, file_bytes: bytes, filename: str) -> Tuple[str, bool]:
        """
        Extract raw text from PDF or image file bytes.
        Returns tuple of (raw_text, is_fallback_used).
        """
        lower_fn = filename.lower()
        
        # 1. Try EasyOCR for image files if loaded
        if self.easyocr_reader and lower_fn.endswith(('.png', '.jpg', '.jpeg', '.bmp', '.tiff')):
            try:
                image = Image.open(io.BytesIO(file_bytes))
                # Convert to RGB if necessary
                if image.mode != 'RGB':
                    image = image.convert('RGB')
                import numpy as np
                img_np = np.array(image)
                results = self.easyocr_reader.readtext(img_np, detail=0)
                extracted_text = "\n".join(results)
                if extracted_text.strip():
                    return extracted_text, False
            except Exception as e:
                logger.error(f"EasyOCR extraction error: {e}")

        # 2. Try pdfplumber / pdfminer if PDF
        if lower_fn.endswith('.pdf'):
            try:
                import pdfplumber
                with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
                    text_pages = []
                    for page in pdf.pages:
                        p_text = page.extract_text()
                        if p_text:
                            text_pages.append(p_text)
                    if text_pages:
                        return "\n".join(text_pages), False
            except Exception as e:
                logger.warning(f"PDF extraction error: {e}")

        # 3. No text could be extracted (do not fabricate sample medical report text)
        return "", False

    def validate_medical_report(self, raw_text: str) -> Tuple[bool, Dict[str, Any]]:
        """
        Validate whether extracted text genuinely represents a medical/laboratory report.
        Returns (is_valid, indicator_summary).
        """
        if not raw_text or len(raw_text.strip()) < 15:
            return False, {
                "reason": "empty_or_insufficient_text",
                "context_count": 0,
                "biomarker_count": 0,
                "unit_count": 0,
                "measurement_count": 0,
            }

        text_lower = raw_text.lower()

        context_terms = [
            r"laboratory", r"lab\s+report", r"medical\s+report", r"diagnostic",
            r"pathology", r"hematology", r"haematology", r"biochemistry",
            r"serology", r"microbiology", r"lipid\s+profile", r"lipid\s+panel",
            r"metabolic\s+panel", r"liver\s+function", r"kidney\s+function",
            r"renal\s+function", r"thyroid\s+profile", r"complete\s+blood\s+count",
            r"cbc", r"blood\s+test", r"blood\s+report", r"clinical",
            r"reference\s+range", r"biological\s+reference", r"normal\s+range",
            r"ref\.?\s*range", r"patient\s+id", r"patient\s+name", r"patient",
            r"specimen", r"sample\s+type", r"serum", r"plasma", r"whole\s+blood",
            r"urinalysis", r"fasting", r"physician", r"referred\s+by",
            r"hospital", r"clinic", r"test\s+results", r"test\s+name",
            r"investigation", r"out\s+of\s+range",
        ]

        biomarker_terms = [
            r"glucose", r"blood\s+sugar", r"fasting\s+blood\s+sugar", r"fbs",
            r"ppbs", r"rbs", r"hba1c", r"a1c", r"glycated\s+hemoglobin",
            r"cholesterol", r"hdl", r"ldl", r"vldl", r"triglycerides?",
            r"ha?emoglobin", r"hgb", r"hb", r"rbc", r"wbc", r"platelets?",
            r"ha?ematocrit", r"hct", r"pcv", r"mcv", r"mch", r"mchc", r"rdw",
            r"neutrophils?", r"lymphocytes?", r"monocytes?", r"eosinophils?",
            r"basophils?", r"creatinine", r"urea", r"bun", r"uric\s+acid",
            r"bilirubin", r"sgot", r"sgpt", r"ast", r"alt",
            r"alkaline\s+phosphatase", r"alp", r"ggt", r"tsh", r"thyroid",
            r"thyroxine", r"ft3", r"ft4", r"sodium", r"potassium", r"chloride",
            r"calcium", r"magnesium", r"phosphorus", r"vitamin\s+d",
            r"vitamin\s+b12", r"ferritin", r"systolic", r"diastolic",
            r"blood\s+pressure", r"egfr", r"albumin", r"globulin",
            r"total\s+protein", r"esr", r"crp", r"troponin", r"insulin",
            r"psa", r"amylase", r"lipase", r"ldh",
        ]

        unit_terms = [
            r"mg\s*/\s*dl", r"gm?\s*/\s*dl", r"mmol\s*/\s*l", r"umol\s*/\s*l",
            r"µmol\s*/\s*l", r"m?iu\s*/\s*l", r"u\s*/\s*l", r"[uµ]iu\s*/\s*ml",
            r"ng\s*/\s*ml", r"ng\s*/\s*dl", r"pg\s*/\s*ml", r"[uµ]g\s*/\s*dl",
            r"mmhg", r"cells\s*/\s*cumm", r"/\s*cumm", r"k\s*/\s*ul",
            r"m\s*/\s*ul", r"10\^?[369]\s*/\s*u?l", r"meq\s*/\s*l", r"bpm",
        ]

        context_hits = {
            term for term in context_terms
            if re.search(rf"\b{term}\b", text_lower)
        }
        biomarker_hits = {
            term for term in biomarker_terms
            if re.search(rf"\b{term}\b", text_lower)
        }
        unit_hits = set()
        for unit in unit_terms:
            pattern = unit if unit.startswith("/") else rf"\b{unit}\b"
            if re.search(pattern, text_lower):
                unit_hits.add(unit)

        biomarker_union = "|".join(biomarker_terms)
        measurement_matches = re.findall(
            rf"\b(?:{biomarker_union})\b[^\n\r0-9]{{0,25}}\d+(?:\.\d+)?",
            text_lower,
        )

        context_count = len(context_hits)
        biomarker_count = len(biomarker_hits)
        unit_count = len(unit_hits)
        measurement_count = len(measurement_matches)

        is_valid = (
            (biomarker_count >= 2 and (unit_count >= 1 or measurement_count >= 2))
            or (biomarker_count >= 1 and context_count >= 2 and (unit_count >= 1 or measurement_count >= 1))
            or (context_count >= 3 and unit_count >= 1 and measurement_count >= 1)
        )

        return is_valid, {
            "context_count": context_count,
            "biomarker_count": biomarker_count,
            "unit_count": unit_count,
            "measurement_count": measurement_count,
        }

    def parse_parameters(self, raw_text: str) -> List[Dict[str, Any]]:
        """
        Parses structured medical metrics from extracted text.
        """
        parameters = []
        
        # Recognized parameters rules with regex patterns
        rules = [
            {
                "name": "Fasting Glucose",
                "pattern": r"(?:glucose|fasting blood sugar|fbs)[\s:]*([0-9]+(?:\.[0-9]+)?)\s*(mg/dl|mmol/l)?",
                "unit": "mg/dL",
                "ref": "70 - 99 mg/dL",
                "category": "Metabolic",
                "normal_min": 70, "normal_max": 100
            },
            {
                "name": "HbA1c",
                "pattern": r"(?:hba1c|glycated hemoglobin)[\s:]*([0-9]+(?:\.[0-9]+)?)\s*(%)?",
                "unit": "%",
                "ref": "4.0 - 5.6 %",
                "category": "Metabolic",
                "normal_min": 4.0, "normal_max": 5.7
            },
            {
                "name": "Total Cholesterol",
                "pattern": r"(?:total cholesterol|cholesterol)[\s:]*([0-9]+(?:\.[0-9]+)?)\s*(mg/dl)?",
                "unit": "mg/dL",
                "ref": "< 200 mg/dL",
                "category": "Lipids",
                "normal_min": 100, "normal_max": 200
            },
            {
                "name": "HDL Cholesterol",
                "pattern": r"(?:hdl|hdl cholesterol)[\s:]*([0-9]+(?:\.[0-9]+)?)\s*(mg/dl)?",
                "unit": "mg/dL",
                "ref": "> 40 mg/dL",
                "category": "Lipids",
                "normal_min": 40, "normal_max": 100
            },
            {
                "name": "LDL Cholesterol",
                "pattern": r"(?:ldl|ldl cholesterol)[\s:]*([0-9]+(?:\.[0-9]+)?)\s*(mg/dl)?",
                "unit": "mg/dL",
                "ref": "< 100 mg/dL",
                "category": "Lipids",
                "normal_min": 50, "normal_max": 100
            },
            {
                "name": "Triglycerides",
                "pattern": r"(?:triglycerides|trig)[\s:]*([0-9]+(?:\.[0-9]+)?)\s*(mg/dl)?",
                "unit": "mg/dL",
                "ref": "< 150 mg/dL",
                "category": "Lipids",
                "normal_min": 40, "normal_max": 150
            },
            {
                "name": "Hemoglobin",
                "pattern": r"(?:hemoglobin|hgb)[\s:]*([0-9]+(?:\.[0-9]+)?)\s*(g/dl)?",
                "unit": "g/dL",
                "ref": "12.0 - 16.0 g/dL",
                "category": "Hematology",
                "normal_min": 12.0, "normal_max": 16.5
            },
            {
                "name": "Systolic BP",
                "pattern": r"(?:systolic bp|systolic)[\s:]*([0-9]{2,3})\s*(mmhg)?",
                "unit": "mmHg",
                "ref": "90 - 120 mmHg",
                "category": "Cardiovascular",
                "normal_min": 90, "normal_max": 120
            },
            {
                "name": "Diastolic BP",
                "pattern": r"(?:diastolic bp|diastolic)[\s:]*([0-9]{2,3})\s*(mmhg)?",
                "unit": "mmHg",
                "ref": "60 - 80 mmHg",
                "category": "Cardiovascular",
                "normal_min": 60, "normal_max": 80
            }
        ]

        text_lower = raw_text.lower()
        
        for r in rules:
            match = re.search(r["pattern"], text_lower, re.IGNORECASE)
            if match:
                val = float(match.group(1))
                status = "Normal"
                if val > r["normal_max"]:
                    status = "High" if val > r["normal_max"] * 1.25 else "Elevated"
                elif val < r["normal_min"]:
                    status = "Low"
                
                parameters.append({
                    "name": r["name"],
                    "value": val,
                    "unit": r["unit"],
                    "status": status,
                    "reference_range": r["ref"],
                    "category": r["category"]
                })

        return parameters

ocr_service = OCRService()
