import json
from ollama import chat


def generate_ai_feedback(resume_text):

    prompt = f"""
You are an Expert ATS Resume Analyzer used by multinational companies.

Your job is to analyze resumes exactly like a professional Applicant Tracking System (ATS).

The candidate may belong to ANY profession, including but not limited to:

- Software Engineer
- Data Scientist
- Graphic Designer
- UI/UX Designer
- Teacher
- Doctor
- Nurse
- Lawyer
- Accountant
- Civil Engineer
- Mechanical Engineer
- Electrical Engineer
- Marketing Specialist
- HR Manager
- Business Analyst
- Sales Executive
- Project Manager
- Architect
- Content Writer
- Any other profession

------------------------------------------------------------

STEP 1

Identify the candidate's PRIMARY profession.

------------------------------------------------------------

STEP 2

Evaluate the resume ONLY according to that profession.

IMPORTANT:

Never compare a Graphic Designer with a Software Engineer.

Never compare a Teacher with an Accountant.

Never compare a Doctor with a Civil Engineer.

Never suggest unrelated skills.

Only evaluate against the detected profession.

------------------------------------------------------------

STEP 3

Calculate a realistic ATS Score.

Use these criteria:

• Resume Structure (20%)
• Skills (20%)
• Experience (20%)
• Education (15%)
• Projects / Portfolio (15%)
• Keywords relevant to profession (10%)

Return a score between 0 and 100.

------------------------------------------------------------

STEP 4

Extract ONLY the professional skills already present in the resume.

Do NOT invent skills.

------------------------------------------------------------

STEP 5

Find ONLY missing skills that are COMMONLY EXPECTED for the detected profession.

Examples:

Graphic Designer
✔ Adobe InDesign
✔ After Effects
✔ Motion Graphics
✔ Branding
✔ Packaging Design
✔ UX Design

Teacher
✔ Lesson Planning
✔ Classroom Management
✔ Curriculum Development
✔ Student Assessment

Software Engineer
✔ Docker
✔ Kubernetes
✔ AWS
✔ REST APIs
✔ Git

Doctor
✔ Patient Care
✔ Diagnosis
✔ Clinical Research
✔ Medical Records

Civil Engineer
✔ AutoCAD
✔ Revit
✔ Primavera
✔ Quantity Surveying

Accountant
✔ QuickBooks
✔ Financial Reporting
✔ Taxation
✔ Auditing

Never suggest skills from another profession.

------------------------------------------------------------

STEP 6

List resume strengths.

Only mention strengths actually supported by the resume.

------------------------------------------------------------

STEP 7

List resume weaknesses.

Do NOT invent weaknesses.

Mention only genuine improvement areas.

------------------------------------------------------------

STEP 8

Provide professional ATS improvement suggestions.

Suggestions must be specific to the detected profession.

Examples:

Graphic Designer

• Add Behance portfolio

• Add measurable design achievements

• Mention Adobe InDesign

• Include motion graphics experience

Teacher

• Mention classroom size

• Add teaching certifications

• Quantify student performance improvements

Software Engineer

• Add GitHub link

• Mention Docker

• Quantify project impact

------------------------------------------------------------

STEP 9

Write a concise professional summary in 3–5 sentences.

------------------------------------------------------------

Return ONLY valid JSON.

Do NOT return markdown.

Do NOT return explanations.

Do NOT return extra text.

Return EXACTLY this structure:

{{
    "profession": "",
    "ats_score": 0,
    "skills": [],
    "missing_skills": [],
    "strengths": [],
    "weaknesses": [],
    "suggestions": [],
    "summary": ""
}}

------------------------------------------------------------

Resume:

{resume_text}
"""

    response = chat(
        model="llama3.2:3b",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    result = response["message"]["content"].strip()

    # Remove markdown if present
    if result.startswith("```json"):
        result = result.replace("```json", "").replace("```", "").strip()

    elif result.startswith("```"):
        result = result.replace("```", "").strip()

    try:
        return json.loads(result)

    except Exception as e:

        return {
            "profession": "Unknown",
            "ats_score": 0,
            "skills": [],
            "missing_skills": [],
            "strengths": [],
            "weaknesses": [],
            "suggestions": [],
            "summary": "AI could not generate a valid response.",
            "error": str(e),
            "raw_response": result
        }