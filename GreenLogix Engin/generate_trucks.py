import json
import random
from datetime import datetime, timedelta

# Seed for reproducibility (optional – remove for more randomness)
random.seed(42)

# List of Maharashtra cities with approximate coordinates (same as before)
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

# Truck types and typical max weight (kg) and dimensions range
truck_types_info = {
    "Open Truck": {"max_weight_range": (5000, 25000), "refrigerated": False, "hazardous": False},
    "Container Truck": {"max_weight_range": (10000, 30000), "refrigerated": False, "hazardous": False},
    "Refrigerated Truck": {"max_weight_range": (3000, 15000), "refrigerated": True, "hazardous": False},
    "Trailer": {"max_weight_range": (15000, 40000), "refrigerated": False, "hazardous": False},
    "Flatbed Truck": {"max_weight_range": (8000, 30000), "refrigerated": False, "hazardous": False},
    "Tanker Truck": {"max_weight_range": (5000, 25000), "refrigerated": False, "hazardous": True},
    "Pickup Truck": {"max_weight_range": (500, 2000), "refrigerated": False, "hazardous": False},
    "Dump Truck": {"max_weight_range": (10000, 35000), "refrigerated": False, "hazardous": False},
}

truck_types = list(truck_types_info.keys())
fuel_types = ["Diesel", "Petrol", "CNG", "Electric"]

# -------------------------------
# Date range for truck availability (must cover shipment dates: Feb–Mar 2026)
# We'll set availability from Feb 1, 2026 to May 31, 2026 (allowing some buffer)
# -------------------------------
avail_start = datetime(2026, 2, 1)
avail_end = datetime(2026, 5, 31)

def random_avail_date():
    return avail_start + timedelta(days=random.randint(0, (avail_end - avail_start).days))

def random_insurance_date():
    # Insurance valid till should be after the truck's availability window
    # We'll set it to a date between Oct 2026 and Dec 2027
    start = datetime(2026, 10, 1)
    end = datetime(2027, 12, 31)
    return start + timedelta(days=random.randint(0, (end - start).days))

def random_truck_number():
    letters = random.choices("ABCDEFGHJKLMNPQRSTUVWXYZ", k=2)
    digits1 = f"{random.randint(10, 99)}"
    digits2 = f"{random.randint(1000, 9999)}"
    return f"MH{digits1}{''.join(letters)}{digits2}"

# Generate 1000 trucks (to match 1000 shipments)
trucks = []
used_numbers = set()

for i in range(1, 1001):  # id from 1 to 1000
    truck_type = random.choice(truck_types)
    info = truck_types_info[truck_type]
    max_weight = random.randint(*info["max_weight_range"])
    
    # Dimensions (cm) – increased to better accommodate shipments
    length = random.randint(300, 2000)
    width = random.randint(150, 350)
    height = random.randint(150, 450)
    
    # Current load (kg) – random between 0 and max_weight, but leave some capacity
    current_load = round(random.uniform(0, max_weight * 0.8), 2)  # at least 20% free
    
    # Current location (city + slight offset)
    current_city = random.choice(cities)
    current_lat = round(current_city["lat"] + random.uniform(-0.02, 0.02), 4)
    current_lng = round(current_city["lng"] + random.uniform(-0.02, 0.02), 4)
    
    # Route destination: 80% different city, 20% same (idle)
    if random.random() < 0.8:
        dest_city = random.choice([c for c in cities if c["name"] != current_city["name"]])
    else:
        dest_city = current_city
    dest_lat = round(dest_city["lat"] + random.uniform(-0.02, 0.02), 4)
    dest_lng = round(dest_city["lng"] + random.uniform(-0.02, 0.02), 4)
    
    # Availability window (between Feb and May 2026)
    available_from = random_avail_date()
    # available_till between 7 and 60 days after available_from, but not after avail_end
    max_days = min(60, (avail_end - available_from).days)
    available_till = available_from + timedelta(days=random.randint(7, max(max_days, 7)))
    
    # Most trucks are available (but some may be unavailable)
    is_available = random.random() < 0.9  # 90% available
    
    base_price_per_km = round(random.uniform(10, 50), 2)
    fuel_type = random.choice(fuel_types)
    
    is_refrigerated = info["refrigerated"] or (truck_type == "Refrigerated Truck")
    hazardous_certified = info["hazardous"] or (truck_type == "Tanker Truck" and random.random() < 0.7)
    
    # Insurance valid till – must be after available_till (and preferably after expected deliveries)
    insurance_valid_till = random_insurance_date()
    # Ensure it's after available_till; if not, adjust
    if insurance_valid_till < available_till:
        insurance_valid_till = available_till + timedelta(days=random.randint(30, 180))
    
    # Unique truck number
    while True:
        truck_number = random_truck_number()
        if truck_number not in used_numbers:
            used_numbers.add(truck_number)
            break
    
    truck_record = {
        "id": i,
        "truck_type": truck_type,
        "max_weight": max_weight,
        "current_load": current_load,
        "length": length,
        "width": width,
        "height": height,
        "current_lat": current_lat,
        "current_lng": current_lng,
        "route_destination_lat": dest_lat,
        "route_destination_lng": dest_lng,
        "available_from": available_from.strftime("%Y-%m-%d"),
        "available_till": available_till.strftime("%Y-%m-%d"),
        "is_available": is_available,
        "base_price_per_km": base_price_per_km,
        "fuel_type": fuel_type,
        "is_refrigerated": is_refrigerated,
        "hazardous_certified": hazardous_certified,
        "insurance_valid_till": insurance_valid_till.strftime("%Y-%m-%d"),
        "truck_number": truck_number
    }
    trucks.append(truck_record)

# Write to JSON file
with open("trucks.json", "w", encoding="utf-8") as f:
    json.dump(trucks, f, indent=2, ensure_ascii=False)

print("✅ trucks.json created with 1000 records.")
print(f"   Availability window: {avail_start.strftime('%Y-%m-%d')} to {avail_end.strftime('%Y-%m-%d')} (with extensions per truck).")