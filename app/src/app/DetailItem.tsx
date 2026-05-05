

type Props = {
    id: string;
    title: string;
    // submitted_at: string;
    // risk_level: number;
    // customer_tier: number;
    // status: number;
    // assigned_reviewer: number;
    // notes_count: number;
    summary: string;

    onApprove?: () => void;
    onReject?: () => void;
    onEscalate?: () => void;
    onClaim?: (by: string) => void;
    onClose: () => void;
}

export default function DetailItem({title, summary, onClaim, onReject, onApprove, onEscalate, onClose}: Props) {

    const claimer = "Alex";


    return <div style={{ position: "fixed", width: "100%", height: "100%", backgroundColor: "#00000088", top: 0, left: 0}} onClick={() => {
        onClose();
    }}>
        <div style={{ border: "1px solid black",  padding: "2rem", background: "white",}}>
            <h2>{title}</h2>
            <p>{summary}</p>

            <label>

            Claimer:
            <input type="text" value={claimer}></input>
                        </label>

            <ul style={{ display: "flex", gap: "1rem"}}>
                <button type="button" className="button" disabled={!onClaim} onClick={() => {
                    onClaim?.(claimer);
                }}>Claim</button>
                <button disabled={!onApprove} onClick={() => {
                    onApprove?.()
                }}>Approve</button>
                <button disabled={!onReject} onClick={() => {
                    onReject?.();
                }}>Reject</button>
                <button disabled={!onEscalate} onClick={() => {
                    onEscalate?.();
                }}>Escalate</button>
            </ul>
        </div>
        </div>




}