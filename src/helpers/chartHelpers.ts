import { supabase } from "../lib/supabase";

export const getUserChartValues = async (
  email: string,
  chartName: string
) => {
  const { data, error } = await supabase
    .from("user_chart_preferences")
    .select("values")
    .eq("email", email)
    .eq("chart_name", chartName)
    .single();

  if (error) return null;
  return data.values;
};

export const saveUserChartValues = async (
  email: string,
  chartName: string,
  values: any
) => {
  await supabase.from("user_chart_preferences").upsert({
    email,
    chart_name: chartName,
    values
  });
};
