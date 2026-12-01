from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class ExtractedParameter(BaseModel):
    name: str = Field(..., description="Parameter name (e.g. Glucose, Cholesterol)")
    value: float = Field(..., description="Numeric value extracted")
    unit: str = Field(..., description="Measurement unit (e.g. mg/dL, g/dL)")
    status: str = Field(..., description="Status: Normal, Elevated, Low, High")
    reference_range: Optional[str] = Field(None, description="Normal reference range string")
    category: Optional[str] = Field("General", description="Parameter category")

class ReportAnalysisResponse(BaseModel):
    filename: str
    file_type: str
    raw_text: str
    extracted_parameters: List[ExtractedParameter]
    summary: str
    processed_at: str
    is_demo_fallback: bool = False
    message: str

class ReportHistoryItem(BaseModel):
    id: str
    filename: str
    processed_at: str
    parameter_count: int
    key_findings: List[str]
