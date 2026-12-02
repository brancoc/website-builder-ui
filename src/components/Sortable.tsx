
import { useSortable } from '@dnd-kit/react/sortable';
// import { useState } from 'react';
import { ContainerLayout } from './Containers.tsx';

type SortableItemProps = {
  id: string;
  index: number;
  typeId: string;
  label: string;
  height: number;
  onHeightChange: (height: number) => void;
  onDelete: (instanceId: string) => void;
};

export function SortableItem({
  id,
  index,
  typeId,
  label,
  height,
  onHeightChange, 
  onDelete }: SortableItemProps) {

    const { ref, isDragging } = useSortable({ id, index });

    // const [height, setHeight] = useState(200);

    const increaseHeight = () => onHeightChange(height + 50);

    const decreaseHeight = () => onHeightChange(Math.max(100, height - 50));

    return (
        <div
        ref={ref}
        style={{ height: `${height}px` }}
        className={`bg-blue-300 p-2 rounded-lg cursor-grab active:cursor-grabbing w-full select-none transition-opacity shadow-sm relative group
            ${isDragging ? 'opacity-50 ring-2 ring-blue-200' : 'opacity-100'}`}
        >
        {/* Delete button */}
        <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            onDelete(id);
            }}
            className="absolute top-2 right-2 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 z-10"
            title="Remove item"
        >
            ✕
        </button>

        {/* Controls heights for Plus or Minus */}
        <div className="absolute top-2 right-10 flex gap-1 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                decreaseHeight();
            }}
            className="bg-gray-700 hover:bg-gray-800 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm"
            title="Decrease height"
            >
                −
            </button>

            <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                increaseHeight();
            }}
            className="bg-gray-700 hover:bg-gray-800 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm"
            title="Increase height"
            >
            +
            </button>
        </div>

        <ContainerLayout
            typeId={typeId}
            label={label}
            height={height}
        />  
        </div>
    );
}
