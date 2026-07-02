COMMON_SKILLS = [
    "python",
    "java",
    "c++",
    "react",
    "node",
    "fastapi",
    "sql",
    "mysql",
    "mongodb",
    "html",
    "css",
    "javascript",
    "git",
    "docker",
    "aws",
]


def analyze_resume(text: str):
    text = text.lower()

    found_skills = []

    missing_skills = []

    for skill in COMMON_SKILLS:

        if skill in text:
            found_skills.append(skill.title())
        else:
            missing_skills.append(skill.title())

    score = int((len(found_skills) / len(COMMON_SKILLS)) * 100)

    suggestions = []

    if score < 40:
        suggestions.append("Add more technical skills.")
        suggestions.append("Improve ATS keywords.")
        suggestions.append("Mention projects.")

    elif score < 70:
        suggestions.append("Include certifications.")
        suggestions.append("Add measurable achievements.")

    else:
        suggestions.append("Excellent ATS compatibility.")
        suggestions.append("Resume looks strong.")

    return {
        "score": score,
        "skills": found_skills,
        "missing": missing_skills,
        "suggestions": suggestions,
    }