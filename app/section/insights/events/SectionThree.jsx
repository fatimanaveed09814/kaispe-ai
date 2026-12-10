import Section from "../../../components/Section";
import EventList from "../../../components/EventList";

const workshopDescription =
    "The Microsoft Agent in a Day Workshop is a beginner-level training program. It helps professionals and developers learn about intelligent AI agents.";

const pastEvents = [
    {
        id: "microsoft-agent-in-a-day-dec-2026",
        day: "04",
        monthYear: "DEC 2026",
        type: "Workshop",
        location: "Online",
        title: "Microsoft Agent in a Day Workshop – December 2026",
        description: workshopDescription,
    },
    {
        id: "microsoft-agent-in-a-day-aug-2026",
        day: "21",
        monthYear: "AUG 2026",
        type: "Workshop",
        location: "Online",
        title: "Microsoft Agent in a Day Workshop – August 2026",
        description: workshopDescription,
    },
    {
        id: "microsoft-agent-in-a-day-jun-2026",
        day: "05",
        monthYear: "JUN 2026",
        type: "Workshop",
        location: "Online",
        title: "Microsoft Agent in a Day Workshop – June 2026",
        description: workshopDescription,
    },
    {
        id: "microsoft-agent-in-a-day-feb-2026",
        day: "11",
        monthYear: "FEB 2026",
        type: "Workshop",
        location: "Online",
        title: "Microsoft Agent in a Day Workshop – February 2026",
        description: workshopDescription,
    },
    {
        id: "microsoft-agent-in-a-day-nov-2025",
        day: "14",
        monthYear: "NOV 2025",
        type: "Workshop",
        location: "Online",
        title: "Microsoft Agent in a Day Workshop – November 2025",
        description: workshopDescription,
    },
];

export default function SectionTwo() {
    return (
        <Section eyebrow="ON DEMAND" whiteTitle="Past " greyTitle="events" tone="muted" className="bg-white">
            <EventList items={pastEvents} showRegister={false} />
        </Section>
    );
}