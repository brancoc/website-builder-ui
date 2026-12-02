import { DragDropProvider } from '@dnd-kit/react';
import { isSortable } from '@dnd-kit/react/sortable';
import { Draggable } from './components/Draggable.tsx';
import { Droppable } from './components/Droppable.tsx';
import { SortableItem } from './components/Sortable.tsx';
import { useState } from 'react';

type DroppedItem = {
  instanceId: string;
  typeId: string;
  label: string;
  height: number;
};

export default function App() {
  const [droppedItems, setDroppedItems] = useState<DroppedItem[]>([]);

  const availableItems = [
    { typeId: 'single-big', label: 'Single Layout' },
    { typeId: 'two-small', label: '2-Col Layout' },
    { typeId: 'two-small-left', label: '2-Col Layout Tilted Left' },
    { typeId: 'two-small-right', label: '2-Col Layout Tilted Right' },
    { typeId: 'three-small', label: '3-Column Layout' },
    { typeId: 'six-small', label: '6-Grid Layout' },
    { typeId: 'nine-small', label: '9-Grid Layout' },
  ];

  // Export dropped items as a downloadable JSON file
  // Used AI to help me understand JSON export file in React
  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(droppedItems, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "dropped_items_layout.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div id="app" className="flex h-screen w-screen overflow-hidden">
          
    <DragDropProvider
      // Actions on drag
      onDragEnd={(event) => {
        if (event.canceled) return;

        const { source, target } = event.operation;
        if (!source) return;

        const sourceId = String(source.id);
        const targetId = target ? String(target.id) : null;

        // CASE 1: An existing item is being dragged
        if (isSortable(source)) {
          // Dropped outside the container: remove it
          if (targetId === null) {
            setDroppedItems((prev) =>
              prev.filter((item) => item.instanceId !== sourceId)
            );
            return;
          }

          // Dropped inside the container: reorder it
          const { initialIndex, index } = source;

          if (initialIndex !== index) {
            setDroppedItems((prev) => {
              const updated = [...prev];

              const [movedItem] = updated.splice(initialIndex, 1);
              updated.splice(index, 0, movedItem);

              return updated;
            });
          }

          return;
        }

        // CASE 2: A new template is being dragged from the sidebar
        const matchedTemplate = availableItems.find(
          (item) => item.typeId === sourceId
        );

        if (!matchedTemplate) return;

        // Only allow dropping inside the container or on an existing item
        const isDroppedInZone =
          targetId === 'droppable' ||
          droppedItems.some((item) => item.instanceId === targetId);

        if (!isDroppedInZone) return;

        // Create item that goes in Droppable Area, with unique ID
        const newItem: DroppedItem = {
          instanceId: crypto.randomUUID(),
          typeId: matchedTemplate.typeId,
          label: matchedTemplate.label,
          height: 200
        };

        setDroppedItems((prev) => [...prev, newItem]);
      }}
    >

      {/* Droppable Area */}
      <div className="w-2/3 flex flex-col h-full border-r">
        {/* Header Bar */}
        <div className="p-4 border-b bg-white flex justify-between items-center shadow-sm">
          <h1 className="font-bold text-lg text-gray-800">Website Template Builder</h1>
          <button
            onClick={handleExport}
            className="bg-gray-500 hover:bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
          >
            Export Template
          </button>
        </div>

        {/* Droppable Container Area, where Dropped Items go  */}
        <div className="p-2 overflow-y-auto flex-1 bg-gray-50/50">
          <Droppable id="droppable">
            {droppedItems.map((item, index) => (
              <SortableItem
                key={item.instanceId}
                id={item.instanceId}
                index={index}
                typeId={item.typeId}
                label={item.label}
                height={item.height}
                onHeightChange={(newHeight : any) => {
                  setDroppedItems((prev) =>
                    prev.map((i) =>
                      i.instanceId === item.instanceId ? { ...i, height: newHeight } : i
                    )
                  );
                }}
                onDelete={(idToRemove) => {
                  setDroppedItems((prev) =>
                    prev.filter((i) => i.instanceId !== idToRemove)
                  );
                }}
              />
            ))}
          </Droppable>
        </div>
      </div>

      {/* Sidebar with Options of Container Templates */}
      <div className="flex-1 p-4 flex flex-col gap-3 bg-gray-50 overflow-y-auto">
        <h2 className="font-semibold text-gray-700">Choose Container:</h2>
        {availableItems.map((item) => (
          <Draggable
            key={item.typeId}
            id={item.typeId}
            typeId={item.typeId}
            label={item.label}
          />
        ))}
      </div>    

    </DragDropProvider>

    </div>
  );
}