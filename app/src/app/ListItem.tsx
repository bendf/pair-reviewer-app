


type Props = {
    id: string;
    title: string;
    // submitted_at: Date;
    // risk_level: number;
    // customer_tier: number;
    // status: number;
    // assigned_reviewer: number;
    // notes_count: number;
    summary: string;

}
export default function ListItem({ id, title, summary}: Props) {
    return <div key={id}>
        <h2>{title}</h2>
        <p>{summary}</p>
    </div>


}