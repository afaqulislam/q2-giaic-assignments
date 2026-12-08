"use client";

import { useEffect, useState } from "react";

type CopyrightYearProps = {
  initialYear: number;
};

export function CopyrightYear({ initialYear }: CopyrightYearProps) {
  const [year, setYear] = useState(initialYear);

  useEffect(() => {
    const currentYear = new Date().getFullYear();

    if (currentYear !== initialYear) {
      setYear(currentYear);
    }
  }, [initialYear]);

  return <>{year}</>;
}
