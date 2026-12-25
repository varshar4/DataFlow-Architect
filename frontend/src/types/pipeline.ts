export type PipelineComponentType = 
    | "sql-database"
    | "etl"
    | "lakehouse"
    | "power-bi"
    | "rest-api";

export type PipelineCategory = 
    | "Data Source"
    | "Processing"
    | "Storage"
    | "Analytics";

export interface PipelineComponent {
    type: PipelineComponentType;
    label: string;
    category: PipelineCategory;
    description: string;
    icon: string;
}