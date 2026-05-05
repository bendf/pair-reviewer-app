"use client";

import { useState } from "react";
import ListItem from "./ListItem";
import DetailItem from "./DetailItem";


const ACTIVE_STATUSES: Status[] = ["unassigned", "in_review"];

// TODO: Zod.ts
export type Status = "unassigned" | "in_review" | "approved" | "rejected" | "escalated";
export type RiskLevel = "high" | "medium" | "low";
export type Tier = "priority" | "standard";
type Item = {
    id: string;
    title: string;
    submitted_at: string;
    risk_level: RiskLevel;
    customer_tier: Tier;
    status: Status;
    assigned_reviewer: string;
    notes_count: number;
    summary: string;
};


type Props = {
    seed_data: Item[];
}
export default function Base({seed_data}: Props) {

    const [data, setData] = useState(seed_data);



    const active_items = data.filter(item => ACTIVE_STATUSES.includes(item.status))


    // TODO: These are probably in inverted order.
    const ordered_items = active_items.toSorted((a,b) => {

      const riskLevelRank = (level: RiskLevel): number => {
        const mapping = {high: 3, medium: 2, low: 1};
        return mapping[level];
      }

      const rlDiff = riskLevelRank(a.risk_level) - riskLevelRank(b.risk_level);

      if(rlDiff == 0) {

        const tierRank = (tier: Tier) => {
          const mapping = { priority: 1, standard: 0};
          return mapping[tier];
        }

        const trDiff = tierRank(a.customer_tier) - tierRank(b.customer_tier);

        return trDiff;

        // TODO: Order by date.


      } else {
        return rlDiff;
      }



    });

    const [activeItemId, setActiveItemId] = useState<string|null>(null);

    const updateItem = (id: string, mod: (prev: Item) => Item) => {
      // TODO: Probably use immer.js?
      setData(old => {
        const idx = old.findIndex(item => item.id === id);

        if(idx < 0) {
          throw "TODO: Some sort of 'unexpected error' UI";
        }

        const before = old.slice(0, idx);
        const after = old.slice(idx+1);

        return [...before, mod(old[idx]), ...after];
      })

    }


    const activeItem = data.find(item => item.id === activeItemId);
    

  return <div style={{ border: "3px solid black", padding: "2rem"}}>
    {activeItemId}
    <ul>
    {data.map(({id, title, summary, status}) => <ListItem key={id}  id={id} title={title} summary={summary} status={status} showPanel={() => setActiveItemId(id)}/>)}
  </ul>

  {activeItem && <DetailItem id={activeItem.id} title={activeItem.title} summary={activeItem.summary} onClose={() => setActiveItemId(null)} onApprove={() => {
    updateItem(activeItem.id, prev => ({
      ...prev,
      status: "approved"
    }))
    setActiveItemId(null)

  }}
  onClaim={(by: string) => {
    updateItem(activeItem.id, prev => ({
      ...prev,
      status: "in_review",
      assigned_reviewer: by
    }))
    setActiveItemId(null)

  }} 

  onEscalate={() => {
    updateItem(activeItem.id, prev => ({
      ...prev,
      status: "escalated"
    }))
    setActiveItemId(null)

  }} 
  onReject={() => {
    updateItem(activeItem.id, prev => ({
      ...prev,
      status: "rejected"
    }))
    setActiveItemId(null)

  }} 
  
  />}
  </div>

}