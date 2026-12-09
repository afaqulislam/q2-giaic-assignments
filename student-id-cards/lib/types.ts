export type Student = {
  /** Stable unique id, used as React key and for print targeting. */
  id: string;
  name: string;
  rollNumber: string;
  /** Printed on the front of the card, exactly as issued by GIAIC. */
  distanceLearning: string;
  city: string;
  center: string;
  campus: string;
  daysTime: string;
  batch: string;
  /** GIAIC track / program, used by the filter chips. */
  track: string;
  /** Used for the registry statistics and the age sort. */
  age: number;
};

export type SortKey = "name" | "age" | "roll";
