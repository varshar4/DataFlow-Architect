import type { PipelineComponent } from "../types/pipeline";

export const componentLibrary: PipelineComponent[] = [
    {
        type: "sql-database",
        label: "SQL Database",
        category: "Data Source",
        description: "Structured relational data source",
        icon: "🗄️",
    },
    {
        type: "rest-api",
        label: "REST API",
        category: "Data Source",
        description: "External API data source",
        icon: "🔌",
    },
    {
        type: "etl",
        label: "ETL Pipeline",
        category: "Processing",
        description: "Extract, Transform, and load data",
        icon: "⚙️",
    },
    {
        type: "lakehouse",
        label: "Lakehouse",
        category: "Storage",
        description: "Unified data storage and analytics",
        icon: "☁️",
    },
    {
        type: "power-bi",
        label: "Power BI",
        category: "Analytics",
        description: "Business intelligence and reporting",
        icon: "📊",
    },
];