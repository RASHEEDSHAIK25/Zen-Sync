#!/usr/bin/env python3
"""
HTTPS Server for ZenSync
This helps with camera access which requires HTTPS in some browsers
"""

import http.server
import ssl
import socketserver
import os
import webbrowser
from pathlib import Path

# Configuration
PORT = 8443
CERT_FILE = 'localhost.pem'
KEY_FILE = 'localhost-key.pem'

def create_self_signed_cert():
    """Create a self-signed certificate for HTTPS"""
    try:
        from cryptography import x509
        from cryptography.x509.oid import NameOID
        from cryptography.hazmat.primitives import hashes
        from cryptography.hazmat.primitives.asymmetric import rsa
        from cryptography.hazmat.primitives import serialization
        from datetime import datetime, timedelta
        
        print("Creating self-signed certificate...")
        
        # Generate private key
        private_key = rsa.generate_private_key(
            public_exponent=65537,
            key_size=2048,
        )
        
        # Create certificate
        subject = issuer = x509.Name([
            x509.NameAttribute(NameOID.COUNTRY_NAME, "US"),
            x509.NameAttribute(NameOID.STATE_OR_PROVINCE_NAME, "Local"),
            x509.NameAttribute(NameOID.LOCALITY_NAME, "Local"),
            x509.NameAttribute(NameOID.ORGANIZATION_NAME, "ZenSync"),
            x509.NameAttribute(NameOID.COMMON_NAME, "localhost"),
        ])
        
        cert = x509.CertificateBuilder().subject_name(
            subject
        ).issuer_name(
            issuer
        ).public_key(
            private_key.public_key()
        ).serial_number(
            x509.random_serial_number()
        ).not_valid_before(
            datetime.utcnow()
        ).not_valid_after(
            datetime.utcnow() + timedelta(days=365)
        ).add_extension(
            x509.SubjectAlternativeName([
                x509.DNSName("localhost"),
            ]),
            critical=False,
        ).sign(private_key, hashes.SHA256())
        
        # Write certificate and key
        with open(CERT_FILE, "wb") as f:
            f.write(cert.public_bytes(serialization.Encoding.PEM))
        
        with open(KEY_FILE, "wb") as f:
            f.write(private_key.private_bytes(
                encoding=serialization.Encoding.PEM,
                format=serialization.PrivateFormat.PKCS8,
                encryption_algorithm=serialization.NoEncryption()
            ))
        
        print("✅ Self-signed certificate created successfully!")
        return True
        
    except ImportError:
        print("❌ cryptography library not found. Installing...")
        import subprocess
        import sys
        subprocess.check_call([sys.executable, "-m", "pip", "install", "cryptography"])
        return create_self_signed_cert()
    except Exception as e:
        print(f"❌ Error creating certificate: {e}")
        return False

def start_https_server():
    """Start HTTPS server"""
    print("🚀 Starting ZenSync HTTPS Server...")
    print(f"📱 Frontend: https://localhost:{PORT}")
    print(f"🔗 Camera Test: https://localhost:{PORT}/camera-test.html")
    print("=" * 50)
    
    # Check if certificate exists
    if not os.path.exists(CERT_FILE) or not os.path.exists(KEY_FILE):
        if not create_self_signed_cert():
            print("❌ Failed to create certificate. Falling back to HTTP server.")
            return start_http_server()
    
    # Create HTTPS server
    handler = http.server.SimpleHTTPRequestHandler
    
    with socketserver.TCPServer(("", PORT), handler) as httpd:
        # Wrap with SSL
        context = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
        context.load_cert_chain(CERT_FILE, KEY_FILE)
        httpd.socket = context.wrap_socket(httpd.socket, server_side=True)
        
        print(f"✅ HTTPS Server running on port {PORT}")
        print("🔒 Camera access should work now!")
        print("⚠️  You may need to accept the self-signed certificate in your browser")
        print("🛑 Press Ctrl+C to stop the server")
        
        # Open browser
        webbrowser.open(f"https://localhost:{PORT}")
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n🛑 Server stopped")

def start_http_server():
    """Fallback HTTP server"""
    print("🚀 Starting ZenSync HTTP Server...")
    print(f"📱 Frontend: http://localhost:{PORT}")
    print(f"🔗 Camera Test: http://localhost:{PORT}/camera-test.html")
    print("⚠️  Camera access may not work in all browsers")
    print("=" * 50)
    
    handler = http.server.SimpleHTTPRequestHandler
    
    with socketserver.TCPServer(("", PORT), handler) as httpd:
        print(f"✅ HTTP Server running on port {PORT}")
        print("🛑 Press Ctrl+C to stop the server")
        
        # Open browser
        webbrowser.open(f"http://localhost:{PORT}")
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n🛑 Server stopped")

if __name__ == "__main__":
    try:
        start_https_server()
    except Exception as e:
        print(f"❌ HTTPS server failed: {e}")
        print("🔄 Falling back to HTTP server...")
        start_http_server()