import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [signalType, setSignalType] = useState("sinusoidal");
  const [signalFrequency, setSignalFrequency] = useState(5);
  const [samplingRate, setSamplingRate] = useState(50);
  const [amplitude, setAmplitude] = useState(1);
  const [quantizationBits, setQuantizationBits] = useState(4);

  const navigate = useNavigate();

  const simulate = () => {
    const params = {
      signal_type: signalType,
      signal_frequency: Number(signalFrequency),
      amplitude: Number(amplitude),
      sampling_rate: Number(samplingRate),
      quantization_bits: Number(quantizationBits),
    };
    navigate("/resultados", { state: params });
  };

  return (
    <div
      style={{
        backgroundColor: "#1F1F1F",
        color: "#F3F4F6",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Open Sans', sans-serif",
      }}
    >
      <div style={{ maxWidth: "700px", width: "100%", padding: "20px" }}>
        <h1 style={{ color: "#FFFFFF", textAlign: "center", marginBottom: "20px" }}>
          Simulador ADC - Digitalización de Señales
        </h1>
        <h3 style={{ color: "grey", textAlign: "center", marginBottom: "20px" }}>(ADC - Digitalización de Señales)</h3>
        <hr></hr>
        <br></br>
        <div
          style={{
            backgroundColor: "#2A2A2A",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <label
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              color: "#E5E7EB",
            }}
          >
            Tipo de señal:
            <select
              value={signalType}
              onChange={(e) => setSignalType(e.target.value)}
              style={{
                marginTop: "5px",
                padding: "6px 10px",
                borderRadius: "4px",
                backgroundColor: "#1F2937",
                color: "#E5E7EB",
                border: "1px solid #4B5563",
              }}
            >
              <option value="sinusoidal">Sinusoidal</option>
              <option value="cuadrada">Cuadrada</option>
              <option value="ruido">Ruido</option>
            </select>
          </label>

          {[{
            label: "Frecuencia señal (Hz):",
            value: signalFrequency,
            setter: setSignalFrequency
          }, {
            label: "Amplitud:",
            value: amplitude,
            setter: setAmplitude
          }, {
            label: "Tasa de muestreo (Hz):",
            value: samplingRate,
            setter: setSamplingRate
          }, {
            label: "Bits de cuantización:",
            value: quantizationBits,
            setter: setQuantizationBits
          }].map(({ label, value, setter }, idx) => (
            <label
              key={idx}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                color: "#E5E7EB",
              }}
            >
              {label}
              <input
                type="number"
                value={value}
                onChange={(e) => setter(e.target.value)}
                style={{
                  marginTop: "5px",
                  padding: "6px 10px",
                  borderRadius: "4px",
                  backgroundColor: "#1F2937",
                  color: "#E5E7EB",
                  border: "1px solid #4B5563",
                  width: "120px",
                }}
              />
            </label>
          ))}

          <button
            onClick={simulate}
            style={{
              marginTop: "10px",
              backgroundColor: "#FFFFFF",
              color: "#000000",
              padding: "10px 20px",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "700",
            }}
          >
            SIMULAR
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
