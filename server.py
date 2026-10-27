"""Local prototype server with direct-link support for client-side routes."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
ROUTES = {'/', '/courses', '/article', '/course/view/id/148', '/about', '/cart', '/checkout'}

class SiteHandler(SimpleHTTPRequestHandler):
    @staticmethod
    def resolve(path):
        return ROOT / 'index.html' if urlsplit(path).path.rstrip('/') in {p.rstrip('/') for p in ROUTES} else None

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        if self.resolve(self.path) is not None:
            self.path = '/index.html'
        super().do_GET()

    def do_HEAD(self):
        if self.resolve(self.path) is not None:
            self.path = '/index.html'
        super().do_HEAD()

if __name__ == '__main__':
    print('iAnalysis prototype: http://127.0.0.1:8080', flush=True)
    ThreadingHTTPServer(('127.0.0.1', 8080), SiteHandler).serve_forever()
