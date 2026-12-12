import { useEffect, useState } from "react";
import axios from "axios";
import { API, clinicToday } from "../api";

// Loads every doctor and their free slots for today.
// rows: null while loading, then [{ doctor, slots }]
export const useDoctorsToday = () => {
  const [rows, setRows] = useState(null);
  const [failed, setFailed] = useState(false);
  const today = clinicToday();

  useEffect(() => {
    let ignore = false;
    const load = async () => {
      try {
        const { data } = await axios.get(`${API}/user/doctors`);
        const withSlots = await Promise.all(
          data.doctors.map(async (doctor) => {
            const res = await axios.get(`${API}/appointment/slots`, {
              params: { doctorId: doctor._id, date: today },
            });
            return { doctor, slots: res.data.slots };
          })
        );
        if (!ignore) setRows(withSlots);
      } catch {
        if (!ignore) setFailed(true);
      }
    };
    load();
    return () => {
      ignore = true;
    };
  }, [today]);

  return { rows, failed, today };
};
