/***********************************************
 * Dijkstra's Algorithm in JavaScript
 ***********************************************/

function dijkstra(graph, start) {
  // Distances : au début toutes infinies sauf le départ
  const distances = {};
  for (let vertex in graph) {
    distances[vertex] = Infinity;
  }
  distances[start] = 0;

  // Ensemble des sommets non visités
  const visited = new Set();

  while (visited.size < Object.keys(graph).length) {
    // Trouver le sommet avec la plus petite distance non encore visité
    let currentVertex = null;
    let smallestDistance = Infinity;

    for (let vertex in distances) {
      if (!visited.has(vertex) && distances[vertex] < smallestDistance) {
        smallestDistance = distances[vertex];
        currentVertex = vertex;
      }
    }

    // Si on ne trouve plus de sommet atteignable, on arrête
    if (currentVertex === null) {
      break;
    }

    // Marquer comme visité
    visited.add(currentVertex);

    // Mettre à jour les distances des voisins
    for (let neighbor in graph[currentVertex]) {
      let newDistance = distances[currentVertex] + graph[currentVertex][neighbor];
      if (newDistance < distances[neighbor]) {
        distances[neighbor] = newDistance;
      }
    }
  }

  return distances;
}

/***********************************************
 * Exemple d'utilisation
 ***********************************************/

const graph = {
  'A': { 'B': 4, 'C': 2 },
  'B': { 'A': 4, 'C': 5, 'D': 10 },
  'C': { 'A': 2, 'B': 5, 'D': 3 },
  'D': { 'B': 10, 'C': 3 }
};

// Test
console.log(dijkstra(graph, 'A'));
// Résultat attendu: { A: 0, B: 4, C: 2, D: 5 }
