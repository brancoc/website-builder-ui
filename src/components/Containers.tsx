type ContainerLayoutProps = {
  typeId: string;
  label: string;
};

export function ContainerLayout({ typeId, label }: ContainerLayoutProps) {
  switch (typeId) {
    case 'single-big': // 1 main containers
      return (
        <div className="w-full">
          <div className="text-xs font-semibold uppercase tracking-wider mb-2 opacity-80">
            {label}
          </div>
          <div className="h-24 bg-blue-600/50 border border-blue-300/40 rounded-md flex items-center justify-center">
            1 Big Container
          </div>
        </div>
      );

    case 'three-small': // 3 containers within 1
      return (
        <div className="w-full">
          <div className="text-xs font-semibold uppercase tracking-wider mb-2 opacity-80">
            {label}
          </div>
          <div className="grid grid-cols-3 gap-2"> 
            {[1, 2, 3].map((num) => ( 
              <div
                key={num}
                className="h-16 bg-blue-600/50 border border-blue-300/40 rounded-md flex items-center justify-center text-sm"
              >
                Box {num}
              </div>
            ))}
          </div>
        </div>
      );

    case 'six-small': // 6 containers within 1
      return (
        <div className="w-full">
          <div className="text-xs font-semibold uppercase tracking-wider mb-2 opacity-80">
            {label}
          </div>
          <div className="grid grid-cols-3 gap-2"> 
            {[1, 2, 3, 4, 5, 6].map((num) => ( 
              <div
                key={num}
                className="h-12 bg-blue-600/50 border border-blue-300/40 rounded-md flex items-center justify-center text-xs"
              >
                Box {num}
              </div>
            ))}
          </div>
        </div>
      );

    default:
      return <div>{label}</div>;
  }
}