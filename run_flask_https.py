#!/usr/bin/env python3
"""
HTTPS Flask Server for ZenSync
This provides HTTPS support for camera access
"""

import ssl
import webbrowser
from app import app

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
        with open('localhost.pem', "wb") as f:
            f.write(cert.public_bytes(serialization.Encoding.PEM))
        
        with open('localhost-key.pem', "wb") as f:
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

def start_https_flask():
    """Start Flask with HTTPS"""
    print("🚀 Starting ZenSync HTTPS Flask Server...")
    print("📱 Frontend: https://localhost:5000")
    print("🔗 Camera Test: https://localhost:5000/camera-test.html")
    print("=" * 50)
    
    # Check if certificate exists
    if not create_self_signed_cert():
        print("❌ Failed to create certificate. Starting HTTP server instead...")
        app.run(debug=True, host='0.0.0.0', port=5000)
        return
    
    # Create SSL context
    context = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    context.load_cert_chain('localhost.pem', 'localhost-key.pem')
    
    print("✅ HTTPS Flask Server starting...")
    print("🔒 Camera access should work now!")
    print("⚠️  You may need to accept the self-signed certificate in your browser")
    print("🛑 Press Ctrl+C to stop the server")
    
    # Open browser
    webbrowser.open("https://localhost:5000")
    
    # Run Flask with HTTPS
    app.run(debug=True, host='0.0.0.0', port=5000, ssl_context=context)

if __name__ == "__main__":
    start_https_flask()
