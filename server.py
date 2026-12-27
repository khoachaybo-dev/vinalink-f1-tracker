#!/usr/bin/env python3
"""
Vinalink F1 Tracker — Local Static & Development Server (Zero Dependencies).
Serves public/ on http://127.0.0.1:8788 with no-cache headers for rapid iteration.
Data syncs directly to Supabase Cloud (with localStorage fallback if offline).
"""

from __future__ import annotations

import functools
import os
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
PUBLIC_DIR = BASE_DIR / "public"
PORT = int(os.environ.get("PORT", "8788"))
HOST = os.environ.get("HOST", "127.0.0.1")


class NoCacheStaticHandler(SimpleHTTPRequestHandler):
    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def log_message(self, format: str, *args: object) -> None:
        sys.stdout.write(f"[VNL-F1] {self.address_string()} - {format % args}\n")
        sys.stdout.flush()


def main() -> None:
    handler = functools.partial(NoCacheStaticHandler, directory=str(PUBLIC_DIR))
    server = ThreadingHTTPServer((HOST, PORT), handler)
    print(f"Vinalink F1 Tracker running at http://{HOST}:{PORT}/")
    print(f"Serving static files from: {PUBLIC_DIR}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server...")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
