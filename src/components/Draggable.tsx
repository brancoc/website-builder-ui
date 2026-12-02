

import { useDraggable } from '@dnd-kit/react';
import { ContainerLayout } from './Containers.tsx';

type DraggableProps = {
  id: string;
  typeId: string;
  label: string;
};

export function Draggable({ id, typeId, label }: DraggableProps) {
  const { ref } = useDraggable({ id });

  return (
    <div
      ref={ref}
      className="bg-blue-300 p-3 rounded-lg cursor-grab active:cursor-grabbing w-full select-none shadow-sm"
    >
      <ContainerLayout typeId={typeId} label={label} />
    </div>
  );
}