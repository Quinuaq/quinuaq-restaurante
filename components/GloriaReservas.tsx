"use client";

import { useId, useMemo, useState } from "react";
import { Arrow } from "./Editorial";

const timeSlots = ["11:30 am", "12:30 pm", "1:30 pm", "2:30 pm", "3:30 pm", "4:00 pm"];
const partySizes = ["2 personas", "3 a 4 personas", "5 a 8 personas", "Mesa familiar (+8)"];
const seatingAreas = ["Terraza Panorámica", "Salón junto al Horno a Leña", "Pérgola en el Jardín"];

export function GloriaReservas() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState(timeSlots[1]);
  const [partySize, setPartySize] = useState(partySizes[1]);
  const [area, setArea] = useState(seatingAreas[0]);
  const [notes, setNotes] = useState("");

  const dateId = useId();
  const timeId = useId();
  const partyId = useId();
  const areaId = useId();
  const notesId = useId();

  const minDate = useMemo(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  }, []);

  const whatsappHref = useMemo(() => {
    const text = [
      "¡Hola QuinuaQ Restaurante! Quisiera reservar una mesa:",
      `Fecha: ${date || "Por definir"}`,
      `Hora: ${time}`,
      `Personas: ${partySize}`,
      `Zona preferida: ${area}`,
      notes ? `Notas: ${notes}` : null,
      "\n¿Tienen disponibilidad?",
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/51946393256?text=${encodeURIComponent(text)}`;
  }, [date, time, partySize, area, notes]);

  return (
    <section className="gloria-section gloria-reservas-section" id="reservas" aria-labelledby="reservas-title">
      <div className="gloria-container">
        <span className="gloria-kicker">R E S E R V A S</span>
        <h2 id="reservas-title" className="gloria-heading-center">
          Planifica tu <span className="gloria-accent">Visita al Valle</span>
        </h2>
        <p className="gloria-sub-center">
          Asegura tu mesa frente a las montañas de Quinua y disfruta del campo ayacuchano sin tiempos de espera.
        </p>

        <div className="gloria-reservas-card">
          <form className="gloria-reservas-form" onSubmit={(e) => e.preventDefault()}>
            <div className="gloria-form-grid">
              {/* Fecha */}
              <div className="gloria-field">
                <label htmlFor={dateId} className="gloria-label">
                  Fecha de visita
                </label>
                <input
                  id={dateId}
                  type="date"
                  min={minDate}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="gloria-input"
                  required
                />
              </div>

              {/* Horario */}
              <div className="gloria-field">
                <label htmlFor={timeId} className="gloria-label">
                  Horario preferido
                </label>
                <select
                  id={timeId}
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="gloria-select"
                >
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              {/* Personas */}
              <div className="gloria-field">
                <label htmlFor={partyId} className="gloria-label">
                  Número de comensales
                </label>
                <select
                  id={partyId}
                  value={partySize}
                  onChange={(e) => setPartySize(e.target.value)}
                  className="gloria-select"
                >
                  {partySizes.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>

              {/* Zona */}
              <div className="gloria-field">
                <label htmlFor={areaId} className="gloria-label">
                  Zona del restaurante
                </label>
                <select
                  id={areaId}
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="gloria-select"
                >
                  {seatingAreas.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Ocasión especial / Notas */}
            <div className="gloria-field gloria-field-full">
              <label htmlFor={notesId} className="gloria-label">
                ¿Celebran alguna ocasión especial o tienen requerimientos dietéticos? (Opcional)
              </label>
              <input
                id={notesId}
                type="text"
                placeholder="Ej. Cumpleaños, aniversario, opción vegetariana..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="gloria-input"
              />
            </div>

            {/* Submit CTA */}
            <div className="gloria-reservas-action">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="gloria-btn-reservar"
              >
                <span>Confirmar Reserva por WhatsApp</span>
                <Arrow diagonal />
              </a>
              <p className="gloria-reservas-help">
                Respuesta inmediata por WhatsApp · +51 946 393 256 · Lunes y Miércoles a Domingo (09:30 - 17:00)
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
