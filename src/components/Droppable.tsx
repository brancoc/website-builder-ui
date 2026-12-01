
import { useDroppable } from '@dnd-kit/react';

type DroppableProps = {
  id: string;
  children: React.ReactNode;
};

export function Droppable({ children, id }: DroppableProps) {
  const { ref } = useDroppable({
    id: id,
  });

  return (
    <div
      ref={ref}
      className={`flex-1 min-h-[200vh] p-4 rounded-xl border-2
                  border-dashed flex flex-col gap-3 border-gray-400`}
    >
      {children}
    </div>
  );
}
