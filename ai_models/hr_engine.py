from statistics import mean
from collections import defaultdict

class HRDecisionEngine:

    def __init__(self, employees):
        self.employees = [e for e in employees if e.salary]
        self.avg_salary = mean([e.salary for e in self.employees]) if self.employees else 0

    # ---------------- SALARY FAIRNESS ----------------
    def salary_fairness(self, emp):
        if emp.salary > self.avg_salary * 1.35:
            return "Overpaid relative to company band"
        elif emp.salary < self.avg_salary * 0.65:
            return "Underpaid – retention risk"
        return "Salary within fair range"

    # ---------------- PROMOTION SCORE ----------------
    def promotion_score(self, emp):
        score = 0
        if emp.salary > self.avg_salary:
            score += 2
        if "senior" in emp.role.lower():
            score += 2
        if "lead" in emp.role.lower():
            score += 3
        return score

    # ---------------- ATTRITION RISK ----------------
    def attrition_risk(self, emp):
        if emp.salary < self.avg_salary * 0.7:
            return "High risk of leaving"
        if "intern" in emp.role.lower():
            return "Short tenure role"
        return "Stable"

    # ---------------- EMPLOYEE REPORT ----------------
    def employee_report(self, emp):

        fairness = self.salary_fairness(emp)
        promotion = self.promotion_score(emp)
        risk = self.attrition_risk(emp)

        if promotion >= 4:
            recommendation = "Promote or assign leadership responsibilities"
        elif risk == "High risk of leaving":
            recommendation = "Consider salary correction"
        else:
            recommendation = "Maintain and monitor performance"

        return f"""
Employee: {emp.name}
Department: {emp.department}
Role: {emp.role}

Salary Analysis: {fairness}
Attrition Risk: {risk}
HR Recommendation: {recommendation}
"""

    # ---------------- COMPANY REPORT ----------------
    def company_report(self):

        if not self.employees:
            return "No workforce data available"

        dept = defaultdict(list)
        for e in self.employees:
            dept[e.department].append(e.salary)

        lines = [f"Company average salary: ₹{round(self.avg_salary,2)}"]

        for d, s in dept.items():
            avg = mean(s)
            diff = ((avg - self.avg_salary) / self.avg_salary) * 100

            if diff > 20:
                lines.append(f"{d} department overpaid by {round(diff,1)}%")
            elif diff < -20:
                lines.append(f"{d} department underpaid by {round(abs(diff),1)}%")

        # promotion candidates
        leaders = [
            e.name for e in self.employees
            if self.promotion_score(e) >= 4
        ]

        if leaders:
            lines.append("Promotion candidates: " + ", ".join(leaders))
        return "\n".join(lines)