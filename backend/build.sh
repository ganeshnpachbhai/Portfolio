#!/usr/bin/env bash
# exit on error
set -o errexit

# Navigate to backend directory if manage.py is inside backend/
if [ -f "backend/manage.py" ]; then
    cd backend
fi

# Install python dependencies
if [ -f "requirements.txt" ]; then
    pip install -r requirements.txt
elif [ -f "../requirements.txt" ]; then
    pip install -r ../requirements.txt
fi

# Run management commands
python manage.py collectstatic --no-input
python manage.py migrate
python create_superuser.py
python seed_data.py
