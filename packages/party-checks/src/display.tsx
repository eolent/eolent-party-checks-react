import type { ReactNode } from "react";
import { useCulture, useT } from "@eolent/shell";
import { Badge } from "@eolent/ui";

/** A badge for the result of a check. */
export function ResultBadge(props: { readonly result: string }): ReactNode {
  const t = useT();
  const variant =
    props.result === "valid" ? "default" : props.result === "invalid" ? "destructive" : "secondary";
  return <Badge variant={variant}>{t(`party-checks.result.${props.result}`)}</Badge>;
}

/** A date with the time of day, as the reader's culture writes it. */
export function useDateTime(): (value: string) => string {
  const culture = useCulture();
  return (value) =>
    new Intl.DateTimeFormat(culture, { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}
