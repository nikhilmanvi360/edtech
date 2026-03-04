FROM python:3.11-slim

# Install system dependencies for WeasyPrint and PostgreSQL
RUN apt-get update && apt-get install -y \
    build-essential \
    libpq-dev \
    python3-dev \
    shared-mime-info \
    libcairo2 \
    libpango-1.0-0 \
    libpangocairo-1.0-0 \
    libgdk-pixbuf2.0-0 \
    libffi-dev \
    shared-mime-info \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

# Train the model during build (using mock data for v1)
RUN export PYTHONPATH=$PYTHONPATH:. && python3 app/ml/train.py

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
