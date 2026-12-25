export type PipelineComponentType = 
    | "sql-database"
    | "etl"
    | "lakehouse"
    | "power-bi"
    | "rest-api";

export interface PipelineComponent {
    type: PipelineComponentType;
    label: string;
    category: string;
    description: string;
}