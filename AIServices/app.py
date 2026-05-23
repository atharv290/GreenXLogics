from fastapi import FastAPI
from engin import run_matching

app = FastAPI()
print("AI Services API initialized and ready to receive requests." )
@app.post("/match")
def match(data: dict):
    shipments = data.get("shipments", [])
    trucks = data.get("trucks", [])

    result = run_matching(shipments, trucks)

    return {
        "success": True,
        "data": result
    }
