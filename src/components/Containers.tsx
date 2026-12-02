
type ContainerLayoutProps = {
  typeId: string;
  label: string;
  height?: number;
};

export function ContainerLayout({
  typeId,
  label,
  height = 200,
}: ContainerLayoutProps) {

  // Account for the outer container's p-2 padding
  const availableHeight = height - 16;

  switch (typeId) {
    case 'single-big':
      return (
        <div className="w-full">
          <div
            style={{ height: `${availableHeight}px` }}
            className="w-full bg-blue-100/50 border border-blue-200/40 rounded-md"
          />
        </div>
      );

    case 'two-small':
      return (
        <div
          className="grid grid-cols-2 gap-2 w-full"
          style={{ height: `${availableHeight}px` }}
        >
          {[1, 2].map((num) => (
            <div
              key={num}
              className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
            />
          ))}
        </div>
      );

    case 'two-small-left':
      return (
        <div
          className="grid grid-cols-[2fr_1fr] gap-2 w-full"
          style={{ height: `${availableHeight}px` }}
        >
          {[1, 2].map((num) => (
            <div
              key={num}
              className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
            />
          ))}
        </div>
      );

    case 'two-small-right':
      return (
        <div
          className="grid grid-cols-[1fr_2fr] gap-2 w-full"
          style={{ height: `${availableHeight}px` }}
        >
          {[1, 2].map((num) => (
            <div
              key={num}
              className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
            />
          ))}
        </div>
      );

    case 'three-small':
      return (
        <div
          className="grid grid-cols-3 gap-2 w-full"
          style={{ height: `${availableHeight}px` }}
        >
          {[1, 2, 3].map((num) => (
            <div
              key={num}
              className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
            />
          ))}
        </div>
      );

    case 'six-small':
      return (
        <div
          className="grid grid-cols-3 grid-rows-2 gap-2 w-full"
          style={{ height: `${availableHeight}px` }}
        >
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <div
              key={num}
              className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
            />
          ))}
        </div>
      );

    case 'nine-small':
      return (
        <div
          className="grid grid-cols-3 grid-rows-3 gap-2 w-full"
          style={{ height: `${availableHeight}px` }}
        >
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <div
              key={num}
              className="h-full bg-blue-100/50 border border-blue-200/40 rounded-md"
            />
          ))}
        </div>
      );

    default:
      return <div>{label}</div>;
  }
}
