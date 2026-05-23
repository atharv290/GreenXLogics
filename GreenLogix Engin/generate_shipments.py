import json
import random
from datetime import datetime, timedelta

# Seed for reproducibility (optional – remove for more randomness)
random.seed(42)

# List of Maharashtra cities with approximate coordinates
cities = [
    {"name": "Mumbai", "lat": 19.0760, "lng": 72.8777},
    {"name": "Pune", "lat": 18.5204, "lng": 73.8567},
    {"name": "Nagpur", "lat": 21.1458, "lng": 79.0882},
    {"name": "Nashik", "lat": 19.9975, "lng": 73.7898},
    {"name": "Aurangabad", "lat": 19.8762, "lng": 75.3433},
    {"name": "Solapur", "lat": 17.6599, "lng": 75.9064},
    {"name": "Kolhapur", "lat": 16.6913, "lng": 74.2447},
    {"name": "Thane", "lat": 19.2183, "lng": 72.9781},
    {"name": "Navi Mumbai", "lat": 19.0330, "lng": 73.0297},
    {"name": "Amravati", "lat": 20.9374, "lng": 77.7799},
    {"name": "Nanded", "lat": 19.1383, "lng": 77.3210},
    {"name": "Jalgaon", "lat": 21.0077, "lng": 75.5626},
    {"name": "Akola", "lat": 20.7037, "lng": 77.0000},
    {"name": "Latur", "lat": 18.4088, "lng": 76.5604},
    {"name": "Dhule", "lat": 20.9042, "lng": 74.7774},
    {"name": "Ahmednagar", "lat": 19.0948, "lng": 74.7500},
    {"name": "Chandrapur", "lat": 19.9593, "lng": 79.2959},
    {"name": "Parbhani", "lat": 19.2686, "lng": 76.7708},
    {"name": "Sangli", "lat": 16.8524, "lng": 74.5815},
    {"name": "Satara", "lat": 17.6805, "lng": 73.9946},
    {"name": "Ratnagiri", "lat": 16.9902, "lng": 73.3121},
    {"name": "Sindhudurg", "lat": 16.1198, "lng": 73.6905},
    {"name": "Wardha", "lat": 20.7453, "lng": 78.6022},
    {"name": "Yavatmal", "lat": 20.3888, "lng": 78.1204},
    {"name": "Bhandara", "lat": 21.1700, "lng": 79.6500},
    {"name": "Gondia", "lat": 21.4608, "lng": 80.1920},
    {"name": "Gadchiroli", "lat": 20.1809, "lng": 80.0046},
    {"name": "Hingoli", "lat": 19.7148, "lng": 77.1486},
    {"name": "Nandurbar", "lat": 21.3665, "lng": 74.2454},
    {"name": "Osmanabad", "lat": 18.1824, "lng": 76.0386},
    {"name": "Beed", "lat": 18.9892, "lng": 75.7563},
    {"name": "Jalna", "lat": 19.8410, "lng": 75.8864},
    {"name": "Buldhana", "lat": 20.5294, "lng": 76.1847},
    {"name": "Washim", "lat": 20.1082, "lng": 77.1402},
    {"name": "Palghar", "lat": 19.6965, "lng": 72.7652},
    {"name": "Raigad", "lat": 18.4965, "lng": 73.0878},
    {"name": "Mira-Bhayandar", "lat": 19.2848, "lng": 72.8557},
    {"name": "Vasai-Virar", "lat": 19.3919, "lng": 72.8397},
    {"name": "Bhiwandi", "lat": 19.2964, "lng": 73.0581},
    {"name": "Malegaon", "lat": 20.5575, "lng": 74.5346},
    {"name": "Panvel", "lat": 18.9894, "lng": 73.1170},
    {"name": "Ichalkaranji", "lat": 16.6964, "lng": 74.4617},
    {"name": "Ambarnath", "lat": 19.2084, "lng": 73.1860},
    {"name": "Ulhasnagar", "lat": 19.2196, "lng": 73.1576},
    {"name": "Dombivli", "lat": 19.2185, "lng": 73.0868},
    {"name": "Kalyan", "lat": 19.2403, "lng": 73.1305},
]

# Possible values
load_types = [
    "General", "Fragile", "Electronics", "Machinery", "Perishable",
    "Chemicals", "Construction Material", "Textiles", "Automotive Parts",
    "Furniture", "Food Items", "Pharmaceuticals", "Glass", "Steel",
    "Cement", "Fertilizers", "Others"
]

truck_types = [
    "Open Truck", "Container Truck", "Refrigerated Truck",
    "Trailer", "Flatbed Truck", "Tanker Truck"
]

priorities = ["Low", "Medium", "High", "Urgent"]

# -------------------------------
# Adjusted date range to match truck availability
# Most trucks are available between Feb 2026 and early Apr 2026.
# We set shipment dates from 2026-02-01 to 2026-03-31.
# -------------------------------
start_date = datetime(2026, 2, 1)
end_date = datetime(2026, 3, 31)
delta_days = (end_date - start_date).days

def random_date():
    return start_date + timedelta(days=random.randint(0, delta_days))

# Generate 1000 shipments with id field
shipments = []
for i in range(1, 1001):  # id from 1 to 1000
    src = random.choice(cities)
    # 90% chance of different destination
    if random.random() < 0.9:
        dst = random.choice([c for c in cities if c["name"] != src["name"]])
    else:
        dst = src  # intra‑city shipment

    weight = round(random.uniform(100, 20000), 2)
    length = random.randint(100, 1800)
    width = random.randint(100, 300)
    height = random.randint(100, 400)
    shipment_date = random_date()
    load_type = random.choice(load_types)

    # Truck type based loosely on load type
    if load_type in ["Perishable", "Pharmaceuticals"]:
        pref_truck = "Refrigerated Truck"
    elif load_type in ["Chemicals", "Fuel"]:
        pref_truck = "Tanker Truck"
    elif load_type in ["Machinery", "Steel", "Construction Material"]:
        pref_truck = "Flatbed Truck"
    elif load_type in ["Fragile", "Glass", "Electronics"]:
        pref_truck = "Container Truck"
    else:
        pref_truck = random.choice(truck_types)

    priority = random.choice(priorities)
    fragile = load_type in ["Fragile", "Glass", "Electronics", "Pharmaceuticals"] or random.random() < 0.1
    # Slightly reduce probability of insurance_required to avoid excessive mismatches
    insurance_required = (
        load_type in ["Electronics", "Pharmaceuticals", "Machinery"] or
        priority in ["High", "Urgent"] or
        random.random() < 0.25  # reduced from 0.3
    )

    expected_delivery = shipment_date + timedelta(days=random.randint(1, 7))
    user_email = f"shipper{random.randint(100,999)}@example.com"

    record = {
        "id": i,
        "source": src["name"],
        "destination": dst["name"],
        "weight": weight,
        "length": length,
        "width": width,
        "height": height,
        "shipment_date": shipment_date.strftime("%Y-%m-%d"),
        "pickupLat": round(src["lat"] + random.uniform(-0.01, 0.01), 4),
        "pickupLng": round(src["lng"] + random.uniform(-0.01, 0.01), 4),
        "dropLat": round(dst["lat"] + random.uniform(-0.01, 0.01), 4),
        "dropLng": round(dst["lng"] + random.uniform(-0.01, 0.01), 4),
        "load_type": load_type,
        "preferred_truck_type": pref_truck,
        "priority": priority,
        "fragile": fragile,
        "insurance_required": insurance_required,
        "expected_delivery_time": expected_delivery.strftime("%Y-%m-%d"),
        "user_email": user_email
    }
    shipments.append(record)

# Write to JSON file
with open("shipments.json", "w", encoding="utf-8") as f:
    json.dump(shipments, f, indent=2, ensure_ascii=False)

print("✅ shipments.json created with 1000 records (id from 1 to 1000).")
print(f"   Shipment dates range from {start_date.strftime('%Y-%m-%d')} to {end_date.strftime('%Y-%m-%d')}.")