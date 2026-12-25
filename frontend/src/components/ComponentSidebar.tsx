import { componentLibrary } from "../utils/componentLibrary";

import type { PipelineComponent } from "../types/pipeline";

interface ComponentSidebarProps {
    onAddComponent: (component: PipelineComponent) => void;
}

function ComponentSidebar({
    onAddComponent,
}: ComponentSidebarProps) {
    return (
        <aside className="component-sidebar">
            <h3>Component Library</h3>

            <p> Select a component to add it to the pipeline.</p>

            <div className="component-list">
                {componentLibrary.map((component) => (
                    <button
                        key={component.type}
                        type="button"
                        className="component-item"
                        onClick={() => onAddComponent(component)}
                    >
                        <strong>{component.icon} {component.label}</strong>

                        <span>{component.category}</span>
                    </button>
                ))}
            </div>
        </aside>
    );
}

export default ComponentSidebar;