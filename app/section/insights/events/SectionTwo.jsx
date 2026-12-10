import Section from "../../../components/Section";
import EventList from "../../../components/EventList";

const upcomingEvents = [
    {
        id: "governing-ai-agents-dec-08",
        day: "00",
        monthYear: "DEC 2026",
        type: "Webinar",
        location: "Online 11:00 GST",
        title: "From Pilot to Production: Governing AI Agents in the Enterprise",
        description:
            "How to move agents out of the pilot stage with the security, data governance, and access controls your compliance team will sign off on.",
        href: "#",
    },
];

export default function SectionTwo() {
    return (
        <Section eyebrow="UPCOMING" whiteTitle="Upcoming " greyTitle="events" tone="muted">
            <EventList items={upcomingEvents} blurred />
        </Section>
    );
}