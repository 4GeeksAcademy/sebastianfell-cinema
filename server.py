from http.server import HTTPServer, SimpleHTTPRequestHandler
HTTPServer(('0.0.0.0', 3000), SimpleHTTPRequestHandler).serve_forever()