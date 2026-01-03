export const HTML_TEMPLATE = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no, viewport-fit=cover" />
  <title>Epidemic Heatmap</title>
  <style>
    body { margin: 0; padding: 0; width: 100vw; height: 100vh; overflow: hidden; }
    #map { width: 100%; height: 100%; }
  </style>
  <!-- Load AMap JS API with Heatmap plugin -->
  <script src="https://webapi.amap.com/maps?v=2.0&key=${process.env.AMAP_KEY}&plugin=AMap.HeatMap"></script>
</head>
<body>
  <div id="map"></div>
  <script>
    let map = null;
    let heatmap = null;

    // Initialize Map
    function initMap() {
      try {
        map = new AMap.Map('map', {
          center: [118.7589, 30.9405],
          zoom: 11,
          viewMode: '2D', // Heatmap sometimes works better in 2D or is just simpler
          pitch: 0,
          mapStyle: 'amap://styles/normal' // Use normal or dark, let's stick to normal for visibility
        });

        // Initialize Heatmap Plugin
        map.plugin(['AMap.HeatMap'], function () {
          heatmap = new AMap.HeatMap(map, {
            radius: 25, // Given the density, 25 is a good start
            opacity: [0, 0.8],
            gradient: {
              0.5: 'blue',
              0.65: 'rgb(117,211,248)',
              0.7: 'rgb(0, 255, 0)',
              0.9: '#ffea00',
              1.0: 'red'
            }
          });
          
          console.log('Heatmap plugin initialized');
          
          if (window.ReactNativeWebView) {
            window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'LOADED' }));
          }
        });

      } catch (e) {
        console.error('Map init error', e);
        if (window.ReactNativeWebView) {
          window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'ERROR', error: e.message }));
        }
      }
    }

    // Handle messages from RN
    function handleMessage(event) {
      try {
        const message = JSON.parse(event.data);
        if (message.type === 'UPDATE_DATA') {
          updateHeatmap(message.payload);
        }
      } catch (e) {
        console.error('Failed to parse message', e);
      }
    }

    function updateHeatmap(points) {
      if (!heatmap) return;
      
      // Convert RN data format to AMap format
      // RN: { latitude, longitude, intensity }
      // AMap: { lat, lng, count }
      
      const data = points.map(p => ({
        lat: p.latitude,
        lng: p.longitude,
        count: p.intensity || 1
      }));
      
      // Find max for better normalization, or hardcode typical value
      const max = 10; // since intensity is 1, overlapping points will add up
      
      heatmap.setDataSet({
        data: data,
        max: max
      });
      
      console.log('Heatmap updated with ' + data.length + ' points');
    }

    // Listeners
    document.addEventListener('message', handleMessage); // Android
    window.addEventListener('message', handleMessage); // iOS

    // Start
    initMap();

  </script>
</body>
</html>
`;
