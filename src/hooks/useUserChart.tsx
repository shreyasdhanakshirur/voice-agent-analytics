import { useState } from "react";
import {
  getUserChartValues,
  saveUserChartValues
} from "../helpers/chartHelpers";

export function UseUserChart(chartName: string) {
  const [previousValues, setPreviousValues] = useState<any>(null);

  const loadPrevious = async (email: string) => {
    const values = await getUserChartValues(email, chartName);
    setPreviousValues(values);
    return values;
  };

  const saveValues = async (email: string, values: any) => {
    await saveUserChartValues(email, chartName, values);
    setPreviousValues(values);
  };

  return {
    previousValues,
    loadPrevious,
    saveValues
  };
}
