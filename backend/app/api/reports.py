from fastapi import APIRouter, UploadFile, File, HTTPException
from datetime import datetime
from app.services.ocr_service import ocr_service
from app.schemas.report_schema import ReportAnalysisResponse, ExtractedParameter
from app.database.db import db

router = APIRouter()

@router.post("/reports/analyze", response_model=ReportAnalysisResponse)
async def analyze_medical_report(file: UploadFile = File(...)):
    # Validate file extension
    allowed = ('.pdf', '.png', '.jpg', '.jpeg', '.bmp', '.tiff')
    if not file.filename.lower().endswith(allowed):
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file format '{file.filename}'. Allowed formats: PDF, PNG, JPG, JPEG, BMP, TIFF."
        )

    try:
        contents = await file.read()
        raw_text, is_fallback = ocr_service.extract_text_from_bytes(contents, file.filename)

        is_valid, _ = ocr_service.validate_medical_report(raw_text)
        if not is_valid:
            raise HTTPException(
                status_code=400,
                detail="This does not appear to be a valid medical report. Please upload a medical report."
            )

        parsed_params = ocr_service.parse_parameters(raw_text)
        
        extracted_objects = [ExtractedParameter(**p) for p in parsed_params]
        
        summary = f"Extracted {len(extracted_objects)} parameters from {file.filename} using OCR analysis."
        now_str = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

        response_data = ReportAnalysisResponse(
            filename=file.filename,
            file_type=file.content_type or "document",
            raw_text=raw_text,
            extracted_parameters=extracted_objects,
            summary=summary,
            processed_at=now_str,
            is_demo_fallback=is_fallback,
            message="Report analyzed successfully."
        )

        # Save to database
        db.save_report(response_data.model_dump())

        return response_data

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to process medical report: {str(e)}")

@router.get("/reports/sample", response_model=ReportAnalysisResponse)
def get_sample_report():
    sample_text = (
        "SAMPLE BLOOD LAB REPORT\n"
        "Fasting Glucose: 138.0 mg/dL (70 - 99 mg/dL) [HIGH]\n"
        "HbA1c: 6.6 % (4.0 - 5.6 %) [HIGH]\n"
        "Total Cholesterol: 220.0 mg/dL (< 200 mg/dL) [HIGH]\n"
        "HDL Cholesterol: 44.0 mg/dL (> 40 mg/dL) [NORMAL]\n"
        "LDL Cholesterol: 142.0 mg/dL (< 100 mg/dL) [HIGH]\n"
        "Systolic BP: 136 mmHg (90 - 120 mmHg) [ELEVATED]\n"
        "Diastolic BP: 88 mmHg (60 - 80 mmHg) [ELEVATED]\n"
    )
    parsed_params = ocr_service.parse_parameters(sample_text)
    extracted_objects = [ExtractedParameter(**p) for p in parsed_params]
    now_str = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    return ReportAnalysisResponse(
        filename="sample_blood_test.pdf",
        file_type="application/pdf",
        raw_text=sample_text,
        extracted_parameters=extracted_objects,
        summary="Loaded pre-configured sample medical report for testing.",
        processed_at=now_str,
        is_demo_fallback=True,
        message="Sample report loaded."
    )

@router.get("/reports/history")
def get_report_history():
    reports = db.get_reports()
    return {"reports": reports, "count": len(reports)}
