"use client";

import React, { useMemo, useState } from "react";
import {
  Clock,
  DollarSign,
  Home,
  Lock,
  UserCheck,
} from "lucide-react";

const cleaners = ["Raman", "Sagar", "Aunty"];

const cottages = [
  "Mark 163",
  "Mark 171",
  "Mark 185",
  "Robert Cottage",
  "Swapna Cottage",
  "Jennifer Cottage",
  "Darnley Basin",
  "Darnley Basin Wildflower",
  "Megan Miles Cottage",
  "Pownal Farm Cottage",
  "Regular Cleaning",
  "Deep Cleaning",
];

const EMPLOYEE_RATE = 15;
const ADMIN_PIN = "2026";
const LOWER_RATE_COTTAGES = [
  "Mark 163",
  "Mark 171",
  "Mark 185",
];

function getClientRate(cottage: string) {
  return LOWER_RATE_COTTAGES.includes(cottage) ? 30 : 35;
}

function calculateHours(
  date: string,
  startTime: string,
  endTime: string
) {
  if (!date || !startTime || !endTime) {
    return { hours: 0, display: "0h 0m" };
  }

  const start = new Date(`${date}T${startTime}`);
  let end = new Date(`${date}T${endTime}`);

  if (end < start) {
    end = new Date(end.getTime() + 24 * 60 * 60 * 1000);
  }

  const diffMs = end.getTime() - start.getTime();
  const totalHours = diffMs / (1000 * 60 * 60);

  const h = Math.floor(totalHours);
  const m = Math.round((totalHours - h) * 60);

  return {
    hours: Number(totalHours.toFixed(2)),
    display: `${h}h ${m}m`,
  };
}

export default function Page() {
  const [entries, setEntries] = useState<any[]>([]);

  const [form, setForm] = useState({
    date: new Date().toISOString().split("T")[0],
    cleaner: "",
    cottage: "",
    startTime: "",
    endTime: "",
  });

  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [pin, setPin] = useState("");

  const preview = calculateHours(
    form.date,
    form.startTime,
    form.endTime
  );

  function submitEntry() {
    if (
      !form.date ||
      !form.cleaner ||
      !form.cottage ||
      !form.startTime ||
      !form.endTime
    ) {
      alert("Please fill all fields");
      return;
    }

    const calc = calculateHours(
      form.date,
      form.startTime,
      form.endTime
    );

    const clientRate = getClientRate(form.cottage);

    const entry = {
      ...form,
      totalTime: calc.display,
      totalHours: calc.hours,
      employeePay: calc.hours * EMPLOYEE_RATE,
      clientCharge: calc.hours * clientRate,
      profit:
        calc.hours * clientRate -
        calc.hours * EMPLOYEE_RATE,
    };

    setEntries([entry, ...entries]);

    alert("Timesheet submitted!");

    setForm({
      date: new Date().toISOString().split("T")[0],
      cleaner: "",
      cottage: "",
      startTime: "",
      endTime: "",
    });
  }

  const totals = useMemo(() => {
    return entries.reduce(
      (acc, e) => {
        acc.hours += e.totalHours;
        acc.pay += e.employeePay;
        acc.revenue += e.clientCharge;
        acc.profit += e.profit;
        return acc;
      },
      {
        hours: 0,
        pay: 0,
        revenue: 0,
        profit: 0,
      }
    );
  }, [entries]);

  return (
    <div
      style={{
        padding: 20,
        fontFamily: "Arial",
        background: "#f4f7f8",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          background: "#0f4c5c",
          color: "white",
          padding: 20,
          borderRadius: 15,
          marginBottom: 20,
        }}
      >
        <h1>Island Care Timesheet App</h1>
        <p>Cleaner Timesheet & Admin Dashboard</p>
      </div>

      <div
        style={{
          background: "white",
          padding: 20,
          borderRadius: 15,
          marginBottom: 20,
        }}
      >
        <h2>Cleaner Entry</h2>

        <div style={{ marginBottom: 10 }}>
          <label>Date</label>
          <br />
          <input
            type="date"
            value={form.date}
            onChange={(e) =>
              setForm({ ...form, date: e.target.value })
            }
          />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Cleaner</label>
          <br />
          <select
            value={form.cleaner}
            onChange={(e) =>
              setForm({ ...form, cleaner: e.target.value })
            }
          >
            <option value="">Select Cleaner</option>

            {cleaners.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Cottage</label>
          <br />
          <select
            value={form.cottage}
            onChange={(e) =>
              setForm({ ...form, cottage: e.target.value })
            }
          >
            <option value="">Select Cottage</option>

            {cottages.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Start Time</label>
          <br />
          <input
            type="time"
            value={form.startTime}
            onChange={(e) =>
              setForm({
                ...form,
                startTime: e.target.value,
              })
            }
          />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>End Time</label>
          <br />
          <input
            type="time"
            value={form.endTime}
            onChange={(e) =>
              setForm({
                ...form,
                endTime: e.target.value,
              })
            }
          />
        </div>

        <div
          style={{
            background: "#eef2f3",
            padding: 10,
            borderRadius: 10,
            marginBottom: 15,
          }}
        >
          <strong>
            Total Time: {preview.display}
          </strong>
          <br />
          Hours: {preview.hours}
        </div>

        <button
          onClick={submitEntry}
          style={{
            background: "#0f4c5c",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: 10,
            cursor: "pointer",
          }}
        >
          Submit Timesheet
        </button>
      </div>

      {!adminUnlocked ? (
        <div
          style={{
            background: "white",
            padding: 20,
            borderRadius: 15,
          }}
        >
          <h2>Admin Login</h2>

          <input
            type="password"
            placeholder="Enter PIN"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
          />

          <button
            onClick={() => {
              if (pin === ADMIN_PIN) {
                setAdminUnlocked(true);
              } else {
                alert("Wrong PIN");
              }
            }}
            style={{
              marginLeft: 10,
            }}
          >
            Unlock
          </button>
        </div>
      ) : (
        <div
          style={{
            background: "white",
            padding: 20,
            borderRadius: 15,
          }}
        >
          <h2>Admin Dashboard</h2>

          <p>Total Hours: {totals.hours.toFixed(2)}</p>
          <p>Payroll: ${totals.pay.toFixed(2)}</p>
          <p>Revenue: ${totals.revenue.toFixed(2)}</p>
          <p>Profit: ${totals.profit.toFixed(2)}</p>

          <table
            border={1}
            cellPadding={10}
            style={{
              width: "100%",
              marginTop: 20,
              borderCollapse: "collapse",
            }}
          >
            <thead>
              <tr>
                <th>Date</th>
                <th>Cleaner</th>
                <th>Cottage</th>
                <th>Total Time</th>
                <th>Hours</th>
                <th>Pay</th>
                <th>Charge</th>
                <th>Profit</th>
              </tr>
            </thead>

            <tbody>
              {entries.map((e, i) => (
                <tr key={i}>
                  <td>{e.date}</td>
                  <td>{e.cleaner}</td>
                  <td>{e.cottage}</td>
                  <td>{e.totalTime}</td>
                  <td>{e.totalHours}</td>
                  <td>${e.employeePay.toFixed(2)}</td>
                  <td>${e.clientCharge.toFixed(2)}</td>
                  <td>${e.profit.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}