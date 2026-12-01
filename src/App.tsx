import { DragDropProvider } from '@dnd-kit/react';
import { move } from '@dnd-kit/helpers';
import { Draggable } from './components/Draggable.tsx';
import { Droppable } from './components/Droppable.tsx';
import { SortableItem } from './components/Sortable.tsx';
import { useState } from 'react';

type DroppedItem = {
  instanceId: string;
  typeId: string;
  label: string;
};

export default function App() {
  const [droppedItems, setDroppedItems] = useState<DroppedItem[]>([]);

  const availableItems = [
    { typeId: 'single-big', label: 'Single Layout' },
    { typeId: 'three-small', label: '3-Column Layout' },
    { typeId: 'six-small', label: '6-Grid Layout' },
  ];

  // Export dropped items as a downloadable JSON file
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
        onDragOver={(event) => {
          const { source } = event.operation;
          if (!source) return;

          const sourceId = String(source.id);
          const isAlreadyDropped = droppedItems.some(
            (item) => item.instanceId === sourceId
          );

          if (isAlreadyDropped) {
            setDroppedItems((items : any) => move(items, event));
          }
        }}
        onDragEnd={(event) => {
          if (event.canceled) return;

          const { target, source } = event.operation;
          if (!source) return;

          const sourceId = String(source.id);
          const targetId = target ? String(target.id) : null;

          const isFromSidebar = availableItems.some(
            (item) => item.typeId === sourceId
          );
          const isAlreadyDropped = droppedItems.some(
            (item) => item.instanceId === sourceId
          );

          const isDroppedInZone =
            targetId === 'droppable' ||
            targetId === null ||
            droppedItems.some((item) => item.instanceId === targetId);

          if (isDroppedInZone) {
            if (isFromSidebar) {
              const matchedTemplate = availableItems.find(
                (item) => item.typeId === sourceId
              );
              if (matchedTemplate) {
                const newItem: DroppedItem = {
                  instanceId: crypto.randomUUID(),
                  typeId: matchedTemplate.typeId,
                  label: matchedTemplate.label,
                };
                setDroppedItems((prev) => [...prev, newItem]);
              }
            }
          } else if (isAlreadyDropped) {
            setDroppedItems((prev) =>
              prev.filter((item) => item.instanceId !== sourceId)
            );
          }
        }}
      >
        {/* Droppable Area*/}
        <div className="w-2/3 flex flex-col h-full border-r">
          {/* Header Bar */}
          <div className="p-4 border-b bg-white flex justify-between items-center shadow-sm">
            <h1 className="font-bold text-lg text-gray-800">Template Builder</h1>
            <button
              onClick={handleExport}
              className="bg-gray-500 hover:bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
            >
              Export Template
            </button>
          </div>

          {/* Droppable Container Area */}
          <div className="p-4 overflow-y-auto flex-1 bg-gray-50/50">
            <Droppable id="droppable">
              {droppedItems.map((item, index) => (
                <SortableItem
                  key={item.instanceId}
                  id={item.instanceId}
                  index={index}
                  typeId={item.typeId}
                  label={item.label}
                  onDelete={(idToRemove) => {
                    setDroppedItems((prev) => prev.filter((i) => i.instanceId !== idToRemove));
                  }}
                />
              ))}
            </Droppable>
          </div>
        </div>

        {/* Sidebar */}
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