import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from users.models import User

email = 'admin@example.com'
password = 'admin123'

u = User.objects.filter(email=email).first()
if u:
    print(f"USER_EXISTS: True")
    print(f"IS_SUPERUSER: {u.is_superuser}")
    print(f"PASSWORD_MATCH: {u.check_password(password)}")
    print(f"IS_ACTIVE: {u.is_active}")
    print(f"ROLE: {u.role}")
else:
    print(f"USER_EXISTS: False")
    # Create it if it doesn't exist
    User.objects.create_superuser(username='admin', email=email, password=password)
    print(f"USER_CREATED: True")
