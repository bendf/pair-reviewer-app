
import seed_data from "../../../data/review_items.json";
import Queue from "./Queue";

export default async function Home() {


  return <Queue seed_data={seed_data} />

}



