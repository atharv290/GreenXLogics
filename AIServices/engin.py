"""
v1 Matching Engine for Truck-Shipment Assignment
import pandas as pd
from geopy.distance import geodesic
from datetime import datetime


# -------------------------------
# Helper: Safe Float
# -------------------------------
def to_float(value):
    try:
        return float(value)
    except:
        return 0.0


# -------------------------------
# Helper: Convert Priority
# -------------------------------
def normalize_priority(value):
    if isinstance(value, str):
        value = value.lower()
        if value == "high":
            return 3
        if value == "medium":
            return 2
        if value == "low":
            return 1
    return to_float(value)


# -------------------------------
# Constraint Validation
# -------------------------------
def is_valid_truck_for_shipment(truck, shipment):

    max_weight = to_float(truck.get('max_weight'))
    current_load = to_float(truck.get('current_load'))
    shipment_weight = to_float(shipment.get('weight'))

    remaining_capacity = max_weight - current_load

    if shipment_weight > remaining_capacity:
        return False

    # Dimension check
    if (
        to_float(shipment.get('length')) > to_float(truck.get('length')) or
        to_float(shipment.get('width')) > to_float(truck.get('width')) or
        to_float(shipment.get('height')) > to_float(truck.get('height'))
    ):
        return False

    # Date check
    shipment_date = pd.to_datetime(shipment.get('shipment_date', datetime.today()))
    available_from = pd.to_datetime(truck.get('available_from', shipment_date))
    available_till = pd.to_datetime(truck.get('available_till', shipment_date))

    if not (available_from <= shipment_date <= available_till):
        return False

    # Insurance check
    if shipment.get('insurance_required', False):
        expected_delivery = pd.to_datetime(
            shipment.get('expected_delivery_time', shipment_date)
        )
        insurance_valid_till = pd.to_datetime(
            truck.get('insurance_valid_till', shipment_date)
        )

        if expected_delivery > insurance_valid_till:
            return False

    return True


# -------------------------------
# Distance Calculation
# -------------------------------
def compute_distances(truck, shipment):

    try:
        truck_lat = truck.get("current_location", {}).get("lat", 0)
        truck_lng = truck.get("current_location", {}).get("lng", 0)

        pickup_lat = shipment.get("pickup_latitude", 0)
        pickup_lng = shipment.get("pickup_longitude", 0)

        drop_lat = shipment.get("drop_latitude", 0)
        drop_lng = shipment.get("drop_longitude", 0)

        deadhead = geodesic(
            (truck_lat, truck_lng),
            (pickup_lat, pickup_lng)
        ).km

        revenue = geodesic(
            (pickup_lat, pickup_lng),
            (drop_lat, drop_lng)
        ).km

    except:
        deadhead = 0
        revenue = 0

    deviation = 0

    return deadhead, revenue, deviation


# -------------------------------
# Main Matching Function
# -------------------------------
def run_matching(shipments_json, trucks_json):

    print("Running matching algorithm...")
    print(f"Received{shipments_json} shipments and {trucks_json} trucks")
    shipment_truck_ranking = {}

    for shipment in shipments_json:

        shipment_id = shipment.get("id")
        shipment_priority = normalize_priority(shipment.get("priority"))

        candidates = []

        for truck in trucks_json:

            if not truck.get("is_available", True):
                continue

            if not is_valid_truck_for_shipment(truck, shipment):
                continue

            deadhead, revenue, deviation = compute_distances(truck, shipment)

            utilization = to_float(shipment.get('weight')) / max(
                to_float(truck.get('max_weight')), 1
            )

            deadhead_ratio = deadhead / max(revenue, 0.1)

            priority_match = 1 if shipment_priority >= 3 else 0

            # Smart scoring formula
            score = (
                utilization * 5
                - deadhead_ratio * 3
                + priority_match * 2
                - deviation * 0.1
            )

            candidates.append({
                "truck_id": int(truck.get("id")),
                "score": round(score, 3),
                "deadhead_km": round(deadhead, 2),
                "revenue_km": round(revenue, 2),
                "utilization": round(utilization, 3)
            })

        shipment_truck_ranking[int(shipment_id)] = sorted(
            candidates,
            key=lambda x: x["score"],
            reverse=True
        )
        print(shipment_truck_ranking)

    return shipment_truck_ranking
"""
import pandas as pd
from geopy.distance import geodesic
from datetime import datetime


MAX_DEADHEAD_KM = 150   # Hard cap (realistic logistics filter)


def to_float(value):
    try:
        return float(value)
    except:
        return 0.0


def normalize_priority(value):
    if isinstance(value, str):
        value = value.lower()
        if value == "high":
            return 3
        if value == "medium":
            return 2
        if value == "low":
            return 1
    return 1


def is_valid_truck_for_shipment(truck, shipment):

    max_weight = to_float(truck.get('max_weight'))
    current_load = to_float(truck.get('current_load'))
    shipment_weight = to_float(shipment.get('weight'))

    remaining_capacity = max_weight - current_load

    if shipment_weight > remaining_capacity:
        return False

    # Dimension check
    if (
        to_float(shipment.get('length')) > to_float(truck.get('length')) or
        to_float(shipment.get('width')) > to_float(truck.get('width')) or
        to_float(shipment.get('height')) > to_float(truck.get('height'))
    ):
        return False

    # Date check
    shipment_date = pd.to_datetime(shipment.get('shipment_date', datetime.today()))
    available_from = pd.to_datetime(truck.get('available_from', shipment_date))
    available_till = pd.to_datetime(truck.get('available_till', shipment_date))

    if not (available_from <= shipment_date <= available_till):
        return False

    # Insurance check
    if shipment.get('insurance_required', False):
        expected_delivery = pd.to_datetime(
            shipment.get('expected_delivery_time', shipment_date)
        )
        insurance_valid_till = pd.to_datetime(
            truck.get('insurance_valid_till', shipment_date)
        )

        if expected_delivery > insurance_valid_till:
            return False

    return True


def compute_distances(truck, shipment):

    try:
        truck_lat = truck.get("current_location", {}).get("lat", 0)
        truck_lng = truck.get("current_location", {}).get("lng", 0)

        pickup_lat = shipment.get("pickup_latitude", 0)
        pickup_lng = shipment.get("pickup_longitude", 0)

        drop_lat = shipment.get("drop_latitude", 0)
        drop_lng = shipment.get("drop_longitude", 0)

        deadhead = geodesic(
            (truck_lat, truck_lng),
            (pickup_lat, pickup_lng)
        ).km

        revenue = geodesic(
            (pickup_lat, pickup_lng),
            (drop_lat, drop_lng)
        ).km

    except:
        return 9999, 0

    return deadhead, revenue


def run_matching(shipments_json, trucks_json):

    shipment_truck_ranking = {}

    for shipment in shipments_json:

        shipment_id = shipment.get("id")
        shipment_priority = normalize_priority(shipment.get("priority"))
        shipment_weight = to_float(shipment.get("weight"))

        candidates = []

        for truck in trucks_json:

            if not truck.get("is_available", True):
                continue

            if not is_valid_truck_for_shipment(truck, shipment):
                continue

            deadhead, revenue = compute_distances(truck, shipment)

            # Hard deadhead filter
            if deadhead > MAX_DEADHEAD_KM:
                continue

            # Trip efficiency
            trip_efficiency = revenue / max((deadhead + revenue), 1)

            # Capacity utilization
            capacity_util = shipment_weight / max(
                to_float(truck.get("max_weight")), 1
            )

            # Priority bonus
            priority_bonus = shipment_priority / 3

            # Final scoring
            score = (
                trip_efficiency * 6
                + capacity_util * 3
                + priority_bonus * 1
            )

            candidates.append({
                "truck_id": int(truck.get("id")),
                "score": round(score, 3),
                "deadhead_km": round(deadhead, 2),
                "revenue_km": round(revenue, 2),
                "trip_efficiency": round(trip_efficiency, 3),
                "capacity_utilization": round(capacity_util, 3)
            })

        shipment_truck_ranking[int(shipment_id)] = sorted(
            candidates,
            key=lambda x: x["score"],
            reverse=True
        )

    return shipment_truck_ranking