"use client";

import { useState } from "react";
import { Arrow } from "./Editorial";

export function ReservationPlanner({ compact = false }: { compact?: boolean }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("13:00");
  const [guests, setGuests] = useState("2");
  const [occasion, setOccasion] = useState("");
  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const displayDate = date ? date.split("-").reverse().join("/") : "";
  const isTuesday = date ? new Date(date + "T12:00:00").getDay() === 2 : false;
  const message = `Hola QuinuaQ, quisiera consultar una mesa para ${guests} personas el ${displayDate} a las ${time}.${occasion ? ` Ocasión: ${occasion}.` : ""} ¿Podrían confirmarme disponibilidad?`;

  return (
    <section className={`reservation-planner wrap${compact ? " planner-compact" : ""}`} id="reservar-mesa" aria-label="Consulta tu mesa">
      {compact && <div className="planner-intro"><h2>Reserva tu mesa</h2><p>Atención directa con nuestro equipo.</p></div>}
      {!compact && <div>
        <h2>
          Tu próxima mesa,
          <br />
          en Quinua.
        </h2>
        <p>
          Elige los detalles de tu visita y continúa por WhatsApp. Nuestro
          equipo revisará la disponibilidad y te responderá personalmente.
        </p>
        <p className="planner-note">
          ¿Vienes con un grupo grande o necesitas una atención especial?
          Cuéntanos al escribir.
        </p>
      </div>}
      <form
        action="https://wa.me/51946393256"
        method="get"
        target="_blank"
        className="table-planner"
      >
        <input type="hidden" name="text" value={message} />
        <div className="planner-fields">
          <label htmlFor="table-date">
            Día de la visita
            <input
              id="table-date"
              type="date"
              value={date}
              min={minDate}
              required
              onInput={(event) => setDate(event.currentTarget.value)}
              onChange={(event) => setDate(event.target.value)}
            />
          </label>
          <label htmlFor="table-time">
            Hora aproximada
            <select
              id="table-time"
              value={time}
              onChange={(event) => setTime(event.target.value)}
            >
              {[
                "09:30",
                "10:00",
                "10:30",
                "11:00",
                "11:30",
                "12:00",
                "12:30",
                "13:00",
                "13:30",
                "14:00",
                "14:30",
                "15:00",
                "15:30",
                "16:00",
              ].map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>
          <label htmlFor="table-guests">
            Personas
            <select
              id="table-guests"
              value={guests}
              onChange={(event) => setGuests(event.target.value)}
            >
              {[
                "1",
                "2",
                "3",
                "4",
                "5",
                "6",
                "7",
                "8",
                "9",
                "10",
                "Más de 10",
              ].map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>
          {!compact && <label htmlFor="table-occasion">
            Ocasión <span>(opcional)</span>
            <select
              id="table-occasion"
              value={occasion}
              onChange={(event) => setOccasion(event.target.value)}
            >
              <option value="">Una visita al campo</option>
              <option>Cumpleaños</option>
              <option>Aniversario</option>
              <option>Encuentro familiar</option>
              <option>Otra celebración</option>
            </select>
          </label>}
        </div>
        {!compact && <p className="planner-summary" aria-live="polite">
          {date
            ? `${guests} personas · ${displayDate} · ${time}${occasion ? " · " + occasion : ""}`
            : "Selecciona el día para preparar tu consulta."}
        </p>}
        <button className="action action-solid" type="submit">
          {compact ? "Consultar mesa" : "Consultar por WhatsApp"} <Arrow diagonal />
        </button>
        {isTuesday && (
          <p role="status">
            Los martes descansamos habitualmente. Consulta con el equipo si
            estás preparando un evento o una visita especial.
          </p>
        )}
        <p className="planner-disclaimer">
          {compact ? "Atención directa por WhatsApp. Tu mesa se confirma con el equipo." : "No se realiza ningún cobro. La mesa queda reservada cuando recibas nuestra confirmación. WhatsApp se abrirá en otra pestaña."}
        </p>
      </form>
    </section>
  );
}
