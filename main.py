from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from fastapi.staticfiles import StaticFiles

# DB
from .database import engine, Base

# ROUTERS
from .routes import employee
from .routes import frontend_api
from .routes import profile_api
from .routes import performance
from .routes import tasks









from .routes import auth



from .chat_socket import router as chat_router
from .routes import ai_employee
from .routes import ai_company


from .routes import org_chart

from backend.routes.notification_api import router as notification_router
from .routes import analytics
from .services.ai_monitor import monitor_loop
import asyncio








# ---------------- APP ----------------
app = FastAPI(title="WorkSense AI Backend")



# ---------------- CORS ----------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# create tables
Base.metadata.create_all(bind=engine)


# ---------------- STATIC FILES (AFTER app created) ----------------
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")




# ---------------- ROUTES ----------------
# ---------------- ROUTES ----------------
# 1. Put the specialized routers FIRST
app.include_router(profile_api.router)   # Now /profile/me will be found!
app.include_router(ai_employee.router)   # Now /ai/employee/me will be found!

app.include_router(employee.router)





app.include_router(frontend_api.router)
app.include_router(auth.router, prefix="/auth")
app.include_router(chat_router)
app.include_router(performance.router)
app.include_router(ai_company.router)
app.include_router(analytics.router)
app.include_router(notification_router)

app.include_router(org_chart.router)




app.include_router(tasks.router)



# ---------------- HEALTH ----------------
@app.get("/")
def root():
    return {"status": "backend running"}




@app.on_event("startup")
async def start_ai_monitor():
    asyncio.create_task(monitor_loop())