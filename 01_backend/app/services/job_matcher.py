import re


def extract_keywords(text):
    """
    Extract keywords from text.
    """

    words = re.findall(r"[A-Za-z][A-Za-z+#.]{2,}", text.lower())

    stop_words = {
        "the", "and", "for", "with", "from", "into", "using",
        "this", "that", "your", "their", "have", "has", "had",
        "are", "was", "were", "will", "would", "should",
        "experience", "professional", "years", "year"
    }

    keywords = {
        word
        for word in words
        if word not in stop_words
    }

    return keywords


def match_resume(resume_text, job_description):

    resume_keywords = extract_keywords(resume_text)

    job_keywords = extract_keywords(job_description)

    matched = sorted(
        resume_keywords.intersection(job_keywords)
    )

    missing = sorted(
        job_keywords - resume_keywords
    )

    if len(job_keywords) == 0:
        score = 0
    else:
        score = round(
            (len(matched) / len(job_keywords)) * 100
        )

    return {
        "match_score": score,
        "matched_skills": matched,
        "missing_skills": missing
    }