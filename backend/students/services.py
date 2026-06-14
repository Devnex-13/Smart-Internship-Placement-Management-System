def calculate_profile_completion(student) -> int:
    weights = {
        "phone": 5,
        "headline": 10,
        "bio": 10,
        "location": 5,
        "resume": 20,
        "profile_photo": 5,
        "linkedin_url": 5,
        "github_url": 5,
        "skills": 15,
        "education": 10,
        "experience": 10,
    }
    score = 0
    for field in ("phone", "headline", "bio", "location", "linkedin_url", "github_url"):
        if getattr(student, field):
            score += weights[field]
    if student.resume:
        score += weights["resume"]
    if student.profile_photo:
        score += weights["profile_photo"]
    if student.student_skills.exists():
        score += weights["skills"]
    if student.education.exists():
        score += weights["education"]
    if student.experiences.exists():
        score += weights["experience"]
    return min(score, 100)


def analyze_resume_score(student) -> int:
    base = 40
    if student.resume:
        base += 25
    base += min(student.student_skills.count() * 3, 15)
    base += min(student.projects.count() * 4, 12)
    base += min(student.certifications.count() * 3, 8)
    if student.bio:
        base += 5
    score = min(base, 100)
    student.resume_score = score
    student.save(update_fields=["resume_score"])
    return score


def skill_gap_analysis(student, job_or_internship):
    required = set(job_or_internship.skills_required.values_list("name", flat=True))
    owned = set(student.student_skills.select_related("skill").values_list("skill__name", flat=True))
    missing = sorted(required - owned)
    matched = sorted(required & owned)
    coverage = int((len(matched) / len(required) * 100)) if required else 100
    return {"matched_skills": matched, "missing_skills": missing, "coverage_percent": coverage}


def recommend_opportunities(student, limit=10):
    from jobs.models import Internship, Job

    owned = set(student.student_skills.values_list("skill_id", flat=True))
    jobs = []
    for job in Job.objects.filter(is_active=True).prefetch_related("skills_required")[:50]:
        req = set(job.skills_required.values_list("id", flat=True))
        if not req:
            match = 50
        else:
            match = int(len(owned & req) / len(req) * 100)
        jobs.append({"type": "job", "id": job.id, "title": job.title, "match_percent": match, "object": job})
    for internship in Internship.objects.filter(is_active=True).prefetch_related("skills_required")[:50]:
        req = set(internship.skills_required.values_list("id", flat=True))
        if not req:
            match = 50
        else:
            match = int(len(owned & req) / len(req) * 100)
        jobs.append(
            {
                "type": "internship",
                "id": internship.id,
                "title": internship.title,
                "match_percent": match,
                "object": internship,
            }
        )
    jobs.sort(key=lambda x: x["match_percent"], reverse=True)
    return jobs[:limit]
