import React, { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import * as d3 from "d3";

function Resultados() {
  const location = useLocation();
  const navigate = useNavigate();
  const svgRef = useRef();
  const [data, setData] = useState(null);

  const params = location.state;

  useEffect(() => {
    if (!params) return;
    fetch("http://127.0.0.1:8000/simulate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    })
      .then((res) => res.json())
      .then((resData) => setData(resData.data))
      .catch((err) => console.error("Error:", err));
  }, [params]);

  useEffect(() => {
    if (!data) return;

    const width = 700;
    const height = 300;
    const margin = { top: 20, right: 30, bottom: 30, left: 50 };
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const xExtent = d3.extent(data, (d) => d.x);
    const yMin = d3.min(data, (d) => Math.min(d.original, d.digital));
    const yMax = d3.max(data, (d) => Math.max(d.original, d.digital));

    const xScale = d3.scaleLinear().domain(xExtent).range([margin.left, width - margin.right]);
    const yScale = d3.scaleLinear().domain([yMin, yMax]).range([height - margin.bottom, margin.top]);

    const lineOriginal = d3.line().x(d => xScale(d.x)).y(d => yScale(d.original));
    const lineDigital = d3.line().x(d => xScale(d.x)).y(d => yScale(d.digital)).curve(d3.curveStepAfter);

    svg.append("g").attr("transform", `translate(0,${height - margin.bottom})`).call(d3.axisBottom(xScale));
    svg.append("g").attr("transform", `translate(${margin.left},0)`).call(d3.axisLeft(yScale));

    svg.append("path").datum(data).attr("fill", "none").attr("stroke", "#10B981").attr("stroke-width", 2).attr("d", lineOriginal);
    svg.append("path").datum(data).attr("fill", "none").attr("stroke", "#EF4444").attr("stroke-width", 2).attr("d", lineDigital);
  }, [data]);

  return (
    <div style={{
      backgroundColor: "#1F1F1F",
      color: "#F3F4F6",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "'Open Sans', sans-serif",
      position: "relative",
      padding: "20px"
    }}>
      <button
        onClick={() => navigate("/")}
        style={{
          position: "absolute", top: "20px", right: "20px",
          backgroundColor: "#FFFFFF", color: "#000",
          padding: "10px 15px", borderRadius: "6px", border: "none", cursor: "pointer"
        }}
      >
        HOME
      </button>

      <div style={{ maxWidth: "800px", width: "100%", textAlign: "center" }}>
        <h2>Resultados de la Simulación</h2>
        <svg ref={svgRef} width={700} height={300}
          style={{
            backgroundColor: "#2A2A2A",
            borderRadius: "8px",
            marginTop: "20px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.3)"
          }} />
      </div>
    </div>
  );
}

export default Resultados;
