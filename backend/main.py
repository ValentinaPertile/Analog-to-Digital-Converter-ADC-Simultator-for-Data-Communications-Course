# backend/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import numpy as np
import uvicorn

app = FastAPI()

# CORS para permitir peticiones desde React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Modelo de los datos esperados del frontend
class SimulateRequest(BaseModel):
    signal_type: str
    signal_frequency: float
    amplitude: float
    sampling_rate: int
    quantization_bits: int

@app.post("/simulate")
async def simulate(req: SimulateRequest):
    # Extraer parámetros
    fs = req.sampling_rate
    bits = req.quantization_bits
    signal_type = req.signal_type
    freq = req.signal_frequency
    amp = req.amplitude

    # Tiempo continuo
    t = np.linspace(0, 1, 1000)

    # Generación de señal analógica
    if signal_type == "sinusoidal":
        analog = amp * np.sin(2 * np.pi * freq * t)
    elif signal_type == "cuadrada":
        analog = amp * np.sign(np.sin(2 * np.pi * freq * t))
    elif signal_type == "ruido":
        analog = amp * np.random.normal(0, 1, len(t))
    else:
        analog = np.zeros_like(t)

    # Muestreo
    step = int(max(1, 1000 / fs))
    sampled_indices = np.arange(0, len(t), step)
    sampled_t = t[sampled_indices]
    sampled_values = analog[sampled_indices]

    # Cuantización
    levels = 2 ** bits
    min_val, max_val = analog.min(), analog.max()
    q_step = (max_val - min_val) / levels
    quantized_values = np.round((sampled_values - min_val) / q_step) * q_step + min_val
    quantized_values = np.clip(quantized_values, min_val, max_val)

    # Interpolación para señal digitalizada
    digital = np.interp(t, sampled_t, quantized_values)

    # Empaquetar datos
    data = [
        {"x": float(ti), "original": float(ai), "digital": float(di)}
        for ti, ai, di in zip(t, analog, digital)
    ]

    return {"data": data}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
