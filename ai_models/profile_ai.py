import random

def build_profile(employee, df):

    # ---------- Experience Estimation ----------
    salary = employee["salary"]

    if salary < 20000:
        level = "Junior"
        years = "0-2 years"
    elif salary < 50000:
        level = "Mid-Level"
        years = "2-6 years"
    else:
        level = "Senior"
        years = "6+ years"

    # ---------- Promotion Readiness ----------
    dept_avg = df[df["department"] == employee["department"]]["salary"].mean()

    if salary > dept_avg * 1.25:
        promotion = "High"
    elif salary > dept_avg * 1.05:
        promotion = "Medium"
    else:
        promotion = "Low"

    # ---------- Attrition Risk ----------
    company_avg = df["salary"].mean()
    risk = "High" if salary < company_avg * 0.7 else "Low"

    # ---------- Skills Generator ----------
    role_skills = {
        "developer": ["Python","APIs","Git","Problem Solving"],
        "manager": ["Leadership","Planning","Communication","Hiring"],
        "analyst": ["Excel","SQL","Data Visualization","Statistics"],
        "hr": ["Recruitment","Policy","Onboarding","People Skills"]
    }

    skills = []
    for key in role_skills:
        if key in employee["role"].lower():
            skills = role_skills[key]

    if not skills:
        skills = ["Communication","Teamwork","Responsibility"]

    # ---------- Personality ----------
    personality = random.choice([
        "Analytical Thinker",
        "Team Collaborator",
        "Independent Performer",
        "Leadership Oriented"
    ])

    return {
        "level": level,
        "experience": years,
        "promotion": promotion,
        "risk": risk,
        "skills": skills,
        "personality": personality
    }
