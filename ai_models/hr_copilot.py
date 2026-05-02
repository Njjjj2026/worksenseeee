import pandas as pd

# ---------- MEMORY ----------
def remember(context, question):
    context.append(question.lower())
    if len(context) > 5:
        context.pop(0)
    return context


# ---------- CORE THINKING ENGINE ----------
def analyze(df: pd.DataFrame, question: str, memory):

    q = question.lower()
    memory = remember(memory, q)

    avg = df.salary.mean()
    highest = df.loc[df.salary.idxmax()]
    lowest = df.loc[df.salary.idxmin()]
    largest_dept = df.department.value_counts().idxmax()

    # -------- FOLLOWUP UNDERSTANDING --------
    if "why" in q and "risk" in " ".join(memory):
        return f"""
Employees below ₹{int(avg*0.6):,} salary are marked risky because
they are 40% under company average ₹{int(avg):,}
"""

    # -------- RISK DETECTION --------
    if "risk" in q:
        risky = df[df.salary < avg*0.6]
        if risky.empty:
            return "No employees currently at attrition risk"
        return risky[["name","salary"]].to_html(index=False)

    # -------- BEST EMPLOYEE --------
    if "best" in q or "top" in q:
        return f"{highest['name']} is top paid employee ₹{highest['salary']:,}"

    # -------- LOWEST --------
    if "lowest" in q:
        return f"{lowest['name']} has lowest salary ₹{lowest['salary']:,}"

    # -------- DEPARTMENT --------
    if "department" in q:
        return f"Largest department is {largest_dept}"

    # -------- RAISE RECOMMENDATION --------
    if "raise" in q or "increment" in q:
        candidates = df[df.salary < avg*0.8]
        return f"""
Recommend salary revision for {len(candidates)} employees.
They earn significantly below company average ₹{int(avg):,}
"""

    # -------- GENERAL ANALYSIS --------
    return f"""
Company Summary:
• Average Salary: ₹{int(avg):,}
• Highest Paid: {highest['name']}
• Lowest Paid: {lowest['name']}
• Largest Dept: {largest_dept}
"""
