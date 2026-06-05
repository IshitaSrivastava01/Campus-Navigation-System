from flask import Flask, request, jsonify
from flask_cors import CORS
from collections import deque

app = Flask(__name__)
CORS(app)

# Fully connected campus graph
graph = {
    'Canteen': ['Library', 'Main Gate'],
    'Library': ['Canteen', 'Admin Block', 'Auditorium'],
    'Admin Block': ['Library', 'Hostel', 'Auditorium'],
    'Hostel': ['Admin Block'],
    'Auditorium': ['Library', 'Admin Block', 'lab'],
    'lab': ['Auditorium', 'Parking Lot', 'hostel', 'Sports Complex'],
    'Main Gate': ['Canteen', 'Parking Lot'],
    'Parking Lot': ['Main Gate', 'lab', 'Sports Complex'],
    'Sports Complex': ['Parking Lot'],
    'Garden': ['Main Gate', 'Library']
}

# Helper function to compute path using BFS
def bfs_path(source, destination):
    queue = deque([(source, [source])])
    visited = set()
    
    while queue:
        current, path = queue.popleft()
        
        if current == destination:
            return path
        
        visited.add(current)
        
        for neighbor in graph.get(current, []):
            if neighbor not in visited:
                queue.append((neighbor, path + [neighbor]))
    
    return []

# Converts a path into graph edges
def build_edges(path):
    return [{'source': path[i], 'target': path[i+1]} for i in range(len(path)-1)]

@app.route('/find-route', methods=['POST'])
def find_route():
    data = request.get_json()
    source = data.get('source')
    destination = data.get('destination')
    
    if source == destination:
        return jsonify({"nodes": [source], "edges": []})
    
    path = bfs_path(source, destination)
    
    if not path:
        return jsonify({"nodes": [], "edges": []})
    
    return jsonify({
        "nodes": path,
        "edges": build_edges(path)
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000) 