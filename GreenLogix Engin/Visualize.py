import json
import folium

# Load shipment-truck ranking JSON (from previous step)
with open("shipment_truck_matches.json") as f:
    shipment_truck_ranking = json.load(f)

# Load shipments and trucks JSON
with open("shipments.json") as f:
    shipments = {s['id']: s for s in json.load(f)}

with open("trucks.json") as f:
    trucks = {t['id']: t for t in json.load(f)}

# Initialize map at India center (or average coordinates)
m = folium.Map(location=[20.5937, 78.9629], zoom_start=5)

# Colors for top 3 trucks
colors = ['red', 'blue', 'green']

# Plot each shipment and its top trucks
for shipment_id_str, top_trucks in shipment_truck_ranking.items():
    shipment_id = int(shipment_id_str.split("_")[1])
    shipment = shipments.get(shipment_id)
    if not shipment:
        continue
    
    pickup = (shipment['pickupLat'], shipment['pickupLng'])
    drop = (shipment['dropLat'], shipment['dropLng'])
    
    # Add pickup and drop markers
    folium.CircleMarker(pickup, radius=5, color='orange', fill=True, fill_color='orange',
                        popup=f"Shipment {shipment_id} Pickup").add_to(m)
    folium.CircleMarker(drop, radius=5, color='purple', fill=True, fill_color='purple',
                        popup=f"Shipment {shipment_id} Drop").add_to(m)
    
    # Draw line from pickup to drop
    folium.PolyLine([pickup, drop], color='orange', weight=2, opacity=0.5).add_to(m)
    
    # Draw top truck paths from current location → pickup → drop
    for idx, t in enumerate(top_trucks):
        truck = trucks.get(t['truck_id'])
        if not truck:
            continue
        truck_loc = (truck['current_lat'], truck['current_lng'])
        color = colors[idx % len(colors)]
        folium.Marker(truck_loc, icon=folium.Icon(color=color),
                      popup=f"Truck {t['truck_id']} Score={t['score']}").add_to(m)
        # Line from truck → pickup → drop
        folium.PolyLine([truck_loc, pickup, drop], color=color, weight=2, opacity=0.7).add_to(m)

# Save map as HTML
m.save("shipment_truck_map.html")
print("Map saved as shipment_truck_map.html")
