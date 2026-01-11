export interface JobProps {
   
        id: number;
        title: string;
        location: string;
        status: ["open", "closed"];
        salary: string;
        description: string;
        closing_date: string;
}
