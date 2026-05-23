import json
import pandas as pd
from geopy.distance import geodesic
from datetime import datetime
import xgboost as xgb
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

# -------------------------------
# Step 0: Load JSON Data
# -------------------------------
with open("GreenLogix Engin/shipments.json") as f:
    shipments = pd.DataFrame(json.load(f))

with open("GreenLogix Engin/trucks.json") as f:
    trucks = pd.DataFrame(json.load(f))

# -------------------------------
# Step 0b: Convert date columns safely
# -------------------------------
for col in ['shipment_date', 'expected_delivery_date']:
    if col in shipments.columns:
        shipments[col] = pd.to_datetime(shipments[col])

for col in ['available_from', 'available_till', 'insurance_valid_till']:
    if col in trucks.columns:
        trucks[col] = pd.to_datetime(trucks[col])

# -------------------------------
# Step 1: Constraint Validation
# -------------------------------
def is_valid_truck_for_shipment(truck, shipment):
    # 1. Weight check
    remaining_capacity = truck.get('max_weight', 0) - truck.get('current_load', 0)
    if shipment.get('weight', 0) > remaining_capacity:
        return False

    # 2. Dimension check
    if (shipment.get('length', 0) > truck.get('length', 0) or
        shipment.get('width', 0) > truck.get('width', 0) or
        shipment.get('height', 0) > truck.get('height', 0)):
        return False

    # 3. Timeline check
    shipment_date = shipment.get('shipment_date', datetime.today())
    if 'available_from' in truck and 'available_till' in truck:
        if not (truck['available_from'] <= shipment_date <= truck['available_till']):
            return False

    # 4. Insurance check
    if shipment.get('insurance_required', False):
        expected_delivery = shipment.get('expected_delivery_date', shipment_date)
        insurance_valid_till = truck.get('insurance_valid_till', shipment_date)
        if expected_delivery > insurance_valid_till:
            return False

    return True

# -------------------------------
# Step 2: Compute Distances
# -------------------------------
def compute_distances(truck, shipment):
    try:
        deadhead = geodesic(
            (truck['current_lat'], truck['current_lng']),
            (shipment['pickupLat'], shipment['pickupLng'])
        ).km
    except:
        deadhead = 0

    try:
        revenue = geodesic(
            (shipment['pickupLat'], shipment['pickupLng']),
            (shipment['dropLat'], shipment['dropLng'])
        ).km
    except:
        revenue = 0

    try:
        deviation = geodesic(
            (truck.get('route_destination_lat', shipment['dropLat']),
             truck.get('route_destination_lng', shipment['dropLng'])),
            (shipment['dropLat'], shipment['dropLng'])
        ).km
    except:
        deviation = 0

    return deadhead, revenue, deviation

# -------------------------------
# Step 3: Prepare Features for XGBoost
# -------------------------------
features_list = []
labels_list = []

for idx, shipment in shipments.iterrows():
    for tidx, truck in trucks.iterrows():
        if not is_valid_truck_for_shipment(truck, shipment):
            continue
        deadhead, revenue, deviation = compute_distances(truck, shipment)
        utilization = shipment.get('weight', 0) / truck.get('max_weight', 1)
        deadhead_ratio = deadhead / max(revenue, 0.1)
        priority_match = 1 if (shipment.get('priority', 0) == 1 and
                               truck.get('base_price_per_km', 0) <= shipment.get('max_price_per_km', truck.get('base_price_per_km', 0))) else 0
        
        features_list.append([deadhead_ratio, utilization, deviation, priority_match])
        # Pseudo label: higher utilization & lower deadhead = better match
        label = utilization / (deadhead_ratio + 0.1)
        labels_list.append(label)

X = pd.DataFrame(features_list, columns=['deadhead_ratio', 'utilization', 'deviation', 'priority_match'])
y = pd.Series(labels_list)

# Standardize features
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# Train/test split
X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2, random_state=42)

# Train XGBoost regressor
model = xgb.XGBRegressor(objective='reg:squarederror', n_estimators=100, max_depth=3, learning_rate=0.1, random_state=42)
model.fit(X_train, y_train)

# -------------------------------
# Step 4: Rank Trucks for Each Shipment
# -------------------------------
shipment_truck_ranking = {}

for idx, shipment in shipments.iterrows():
    candidates = []
    for tidx, truck in trucks.iterrows():
        if not is_valid_truck_for_shipment(truck, shipment):
            continue
        deadhead, revenue, deviation = compute_distances(truck, shipment)
        utilization = shipment.get('weight', 0) / truck.get('max_weight', 1)
        deadhead_ratio = deadhead / max(revenue, 0.1)
        priority_match = 1 if (shipment.get('priority', 0) == 1 and
                               truck.get('base_price_per_km', 0) <= shipment.get('max_price_per_km', truck.get('base_price_per_km', 0))) else 0
        
        features = scaler.transform([[deadhead_ratio, utilization, deviation, priority_match]])
        score = model.predict(features)[0]
        candidates.append({
            'truck_id': truck['id'],
            'score': score,
            'deadhead_km': deadhead,
            'revenue_km': revenue,
            'utilization': utilization
        })

    shipment_truck_ranking[shipment['id']] = sorted(candidates, key=lambda x: x['score'], reverse=True)

# -------------------------------
# Step 5: Display Top 3 Trucks
# -------------------------------
for shipment_id, trucks_list in shipment_truck_ranking.items():
    print(f"\nShipment {shipment_id} top trucks:")
    for t in trucks_list[:3]:
        print(f"  Truck {t['truck_id']}: Score={t['score']:.2f}, Deadhead={t['deadhead_km']:.1f} km, Revenue={t['revenue_km']:.1f} km, Utilization={t['utilization']:.2f}")
