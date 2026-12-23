import { useQuery } from "@tanstack/react-query";
import { getActivities } from "../../api/api";
import { queryKeys } from "../../api/queryKeys";
import { GoalsSection as Goals } from "./GoalsSection";
import { YearProgressChart } from "./YearProgressChart";
import { WeeklyAreaChart } from "../training/WeeklyDistanceChart";
import { Section, CardPlaceholder } from "../../shared";

export function OverviewSection() {
  const { data: activities = [] } = useQuery({
    queryKey: queryKeys.activities,
    queryFn: getActivities,
  });

  if (activities.length === 0) {
    return (
      <>
        <Section>
          <CardPlaceholder height="h-56" />
        </Section>
        <Section>
          <CardPlaceholder height="h-96" />
        </Section>
      </>
    );
  }

  return (
    <>
      <Section title="Goals">
        <Goals activities={activities} />
      </Section>
      <Section>
        <WeeklyAreaChart activities={activities} />
      </Section>
      <Section>
        <YearProgressChart activities={activities} />
      </Section>
    </>
  );
}
