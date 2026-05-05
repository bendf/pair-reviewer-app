import { Status } from "./Queue";



type Props = {
    id: string;
    title: string;
    // submitted_at: Date;
    // risk_level: number;
    // customer_tier: number;
     status: Status;
    // assigned_reviewer: number;
    // notes_count: number;
    summary: string;
    showPanel: () => void;

}
export default function ListItem({ id, title, summary, showPanel, status}: Props) {
    return <div key={id} onClick={() => showPanel()} style={{ border: "1px solid black", padding: "1rem"}}>
        <h2>{title}</h2>
        <p>{summary}</p>
        <p>{status}</p>
    </div>
}