from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

def match_resume(job_desc: str, resume: str):
    vectorizer = TfidfVectorizer()
    vectors = vectorizer.fit_transform([job_desc, resume])
    similarity = cosine_similarity(vectors[0:1], vectors[1:2])[0][0]
    return round(similarity * 100, 2)