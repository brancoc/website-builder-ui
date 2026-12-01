import { useSortable } from '@dnd-kit/react/sortable';
import { ContainerLayout } from './Containers.tsx';

type SortableItemProps = {
  id: string;
  index: number;
  typeId: string;
  label: string;
  onDelete: (instanceId: string) => void;
};

export function SortableItem({ id, index, typeId, label, onDelete }: SortableItemProps) {
  const { ref, isDragging } = useSortable({ id, index });

  return (
    <div
      ref={ref}
      className={`bg-blue-500 text-white p-4 rounded-lg cursor-grab active:cursor-grabbing w-full select-none transition-opacity shadow-sm relative group
        ${isDragging ? 'opacity-50 ring-2 ring-blue-300' : 'opacity-100'}`}
    >
      {/* Delete button that appears on hover */}
      <button
        type="button"
        onPointerDown={(e) => e.stopPropagation()} // Stop dnd-kit from tracking this pointer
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

      <ContainerLayout typeId={typeId} label={label} />
    </div>
  );
}