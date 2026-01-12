export interface JobProps {
   
        id: number;
        title: string;
        location: string;
        status: ["open", "closed"];
        salary: string;
        description: string;
        closing_date: string;
        applications_count?:number;
}

export interface ApplicationProps {
   
        id: number;
        applicant_name: string;
        applicant_email: string;
        status: ["applied", "shortlisted","interviewed","hired","rejected"];
        resume_path:string;
        my_job: {id:number;title:string;};
        // my_job_id:number;
}
