import pandas as pd

def analyze(df: pd.DataFrame, question: str, memory):

    q = question.lower()

    # ---------------- COMPANY QUESTIONS ----------------
    if "average" in q:
        return f"The company average salary is ₹{int(df.salary.mean()):,}"

    if "highest" in q or "top salary" in q:
        emp = df.loc[df.salary.idxmax()]
        return f"{emp['name']} earns the highest salary ₹{emp['salary']:,}"

    if "lowest" in q:
        emp = df.loc[df.salary.idxmin()]
        return f"{emp['name']} earns the lowest salary ₹{emp['salary']:,}"

    # ---------------- EMPLOYEE INFO ----------------
    for name in df["name"]:
        if name.lower() in q:
            emp = df[df.name.str.lower()==name.lower()].iloc[0]
            return f"{emp['name']} works in {emp['department']} as {emp['role']} earning ₹{emp['salary']:,}"

    # ---------------- UNDERPAID DETECTION ----------------
    avg = df.salary.mean()
    underpaid = df[df.salary < avg * 0.6]

    if "underpaid" in q or "low salary" in q:
        if len(underpaid)==0:
            return "No employees appear significantly underpaid"
        names = ", ".join(underpaid.name.tolist())
        return f"Potential underpaid employees: {names}"

    # ---------------- DEPARTMENT ANALYSIS ----------------
    if "department" in q or "team" in q:
        largest = df.department.value_counts().idxmax()
        return f"The largest workforce is in {largest} department"

    # ---------------- DEFAULT ----------------
    return "I analyzed the workforce data but couldn't understand clearly. Try asking about salary, employees, or departments."
